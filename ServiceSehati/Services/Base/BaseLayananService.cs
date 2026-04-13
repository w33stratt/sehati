using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using Model;
using Model.Camunda;
using Model.Layanan;
using Model.Layanan.Dto;
using ServiceSehati.Data;
using ServiceSehati.Helpers;
using ServiceSehati.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Zeebe.Client.Api.Responses;

namespace ServiceSehati.Services.Base;

public class BaseLayananService<TModel, TStatus, TTransaction, TNote> : ILayananService<TModel, TStatus, TTransaction, TNote>
    where TModel : class, IModel<long>, ICamundaModel<TStatus>, new()
    where TStatus : struct
    where TTransaction : class, ILayananTransaction<TModel, long, TStatus>, new()
    where TNote : class, ILayananNote<TModel, long, TStatus>, new()
{
    protected readonly SehatiDbContext dbContext;
    protected readonly UserResolverService userResolverService;
    protected readonly ILogger<BaseLayananService<TModel, TStatus, TTransaction, TNote>> logger;
    protected readonly ITasklistService tasklistService;
    protected readonly IZeebeService zeebeService;

    public BaseLayananService(
        SehatiDbContext dbContext,
        UserResolverService userResolverService,
        ILogger<BaseLayananService<TModel, TStatus, TTransaction, TNote>> logger,
        ITasklistService tasklistService,
        IZeebeService zeebeService
        )
    {
        this.dbContext = dbContext;
        this.logger = logger;
        this.tasklistService = tasklistService;
        this.zeebeService = zeebeService;
        this.userResolverService = userResolverService;
    }

    public virtual async Task<TaskResponseDto> GetTaskAsync(string taskId)
    {
        var result = await tasklistService.Get(taskId);
        return result;
    }

    public virtual async Task<List<TaskSearchResponseDto>> GetAllTasksAsync(IQueryCollection taskQueries)
    {
        var request = new TaskSearchRequestDto { PageSize = 5000 };
        request = TaskListHelper.ApplyTaskQuery(request, taskQueries);
        var result = await tasklistService.Search(request);
        return result;
    }

    public virtual async Task<TStatus> HandleApprovalAsync(
        TModel model,
        ApprovalStatus approvalStatus,
        TStatus status,
        TStatus? returnStatus = null,
        Func<TModel, Task> reviseAsync = null,
        Func<TModel, Task> rejectAsync = null
        )
    {
        switch (approvalStatus)
        {
            case ApprovalStatus.Reject:
                var rejectStatus = (TStatus)Enum.ToObject(typeof(TStatus), 777);
                await rejectAsync(model);
                return rejectStatus;
            case ApprovalStatus.Revise:
                var reviseStatus = (TStatus)Enum.ToObject(typeof(TStatus), 888);
                await reviseAsync(model);
                return reviseStatus;
            case ApprovalStatus.Return when returnStatus != null:
                return returnStatus.Value;
            case ApprovalStatus.Approve:
                return status;
            default:
                throw new NotImplementedException();
        }
    }

    public async Task ApprovalSimpleAsync(
        TModel model,
        ApproveTaskDto approveModel,
        TStatus defaultStatus,
        TStatus? returnStatus = null,
        Func<TModel, Task> reviseAsync = null,
        Func<TModel, Task> rejectAsync = null,
        List<VariableInputDto> variables = null
        )
    {
        if (approveModel.Status == ApprovalStatus.Return && returnStatus == null)
            throw new BadRequestException("Tidak ada aksi kembalikan.");

        var processInstanceKey = model.ProcessInstanceKey.Value;
        var processInstanceVersion = model.ProcessInstanceVersion.Value;
        var status = await HandleApprovalAsync(model, approveModel.Status, defaultStatus, returnStatus, reviseAsync, rejectAsync);

        model.LastStatus = status;
        var trans = GetTransactionModel(model.Id, processInstanceKey, processInstanceVersion, status);

        if (!string.IsNullOrWhiteSpace(approveModel.Note))
        {
            var author = userResolverService.GetFullName();
            var isPublic = approveModel.Status == ApprovalStatus.Reject || approveModel.Status == ApprovalStatus.Revise;
            var note = GetNoteModel(model, status, approveModel.Note, author, isPublic, true);
            dbContext.Add(note);
        }

        dbContext.Add(trans);
        dbContext.Update(model);
        await dbContext.SaveChangesAsync();

        if (approveModel.Status == ApprovalStatus.Approve || approveModel.Status == ApprovalStatus.Return)
        {
            var completeRequest = new TaskCompleteRequestDto();
            if (variables != null)
                completeRequest.Variables = variables;
            await Complete(approveModel.TaskId, completeRequest);
        }
        else
        {
            await CancelWorkflowInstance(processInstanceKey);
        }
    }

    public virtual async Task<IProcessInstanceResponse> StartWorkflowInstance(string bpmnProcessId, string variablesJson)
    {
        return await zeebeService.StartWorkflowInstance(bpmnProcessId, variablesJson);
    }

    public virtual async Task<ICancelProcessInstanceResponse> CancelWorkflowInstance(long processInstanceKey)
    {
        return await zeebeService.CancelWorkflowInstance(processInstanceKey);
    }

    public virtual async Task<TaskResponseDto> Complete(string taskId, TaskCompleteRequestDto request)
    {
        return await tasklistService.Complete(taskId, request);
    }   

    public async Task<IPublishMessageResponse> SendMessageAsync(string messageName, string correlationKey, string variablesJson)
    {
        return await zeebeService.SendMessage(messageName, correlationKey, variablesJson);
    }

    public async Task<ISetVariablesResponse> UpdateVariablesAsync(long processInstanceKey, string variablesJson)
    {
        return await zeebeService.UpdateVariables(processInstanceKey, variablesJson);
    }

    public virtual async Task<bool> AuthorizeComplete(string taskId, string processInstanceKey, string taskDefinitionId)
    {
        var task = await GetTaskAsync(taskId);
        return task.ProcessInstanceKey == processInstanceKey && task.TaskDefinitionId == taskDefinitionId;
    }

    public virtual async Task<IList<TNote>> GetAllNotesAsync(long id, bool? isPublic = null, bool? isAction = null)
    {
        var noteQuery = (IQueryable<TNote>)dbContext.Set<TNote>();
        if (isPublic.HasValue)
            noteQuery = noteQuery.Where(e => e.IsPublic == isPublic.Value);
        if (isAction.HasValue)
            noteQuery = noteQuery.Where(e => e.IsAction == isAction.Value);
        noteQuery = noteQuery.Where(e => e.FkEntityId.Equals(id));
        noteQuery = noteQuery.OrderByDescending(e => e.Id);
        return await noteQuery.ToListAsync();
    }

    public virtual TTransaction GetTransactionModel(TModel model, TStatus status)
    {
        return new TTransaction()
        {
            Status = status,
            ProcessInstanceKey = model.ProcessInstanceKey.Value,
            ProcessInstanceVersion = model.ProcessInstanceVersion.Value,
            FkEntityId = model.Id,
        };
    }

    public virtual TTransaction GetTransactionModel(long entityId, long processInstanceKey, long processInstanceVersion, TStatus status)
    {
        return new TTransaction()
        {
            Status = status,
            ProcessInstanceKey = processInstanceKey,
            ProcessInstanceVersion = processInstanceVersion,
            FkEntityId = entityId,
        };
    }

    public virtual TNote GetNoteModel(TModel model, TStatus status, string note, string author, bool isPublic, bool isAction)
    {
        return new TNote
        {
            Note = note,
            Author = author,
            Status = status,
            FkEntityId = model.Id,
            IsPublic = isPublic,
            IsAction = isAction
        };
    }

    public async Task<string> GetNumberAsync(LayananType type, string satkerCode, bool isPermit = false)
    {
        var year = DateTime.Now.Year;
        return await GetNumberAsync(type, satkerCode, year, isPermit);
    }

    protected async Task<string> GetNumberAsync(LayananType type, string satkerCode, int year, bool isPermit = false)
    {
        var counter = await dbContext.Set<LayananCounter>()
            .Where(e => e.Year == year)
            .Where(e => e.Type == type)
            .Where(e => e.SatuanKerjaCode == satkerCode)
            .Where(e => e.IsPermit == isPermit)
            .FirstOrDefaultAsync();

        if (counter == null)
        {
            counter = new LayananCounter
            {
                Type = type,
                SatuanKerjaCode = satkerCode,
                Year = year,
                IsPermit = isPermit,
                Format = GetNumberFormat(type, isPermit),
                Counter = 0
            };

            dbContext.Add(counter);
            await dbContext.SaveChangesAsync();
        }

        counter.Counter += 1;

        // TODO: ADD RETRY COUNT? TO PREVENT INFINITE LOOP?
        var saved = false;
        while (!saved)
        {
            try
            {
                dbContext.Update(counter);
                await dbContext.SaveChangesAsync();
                saved = true;
            }
            catch (DbUpdateConcurrencyException ex)
            {
                HandleCounterConcurrencyException(ex);
            }
        }

        return string.Format(counter.Format, satkerCode, counter.Year, counter.Counter.ToString("00000"));
    }

    protected virtual string GetRevisionNumber(string number, int revision, LayananType type)
    {
        return type switch
        {
            _ => number + "/REV/" + revision.ToString("000"),
        };
    }

    // # counter
    protected virtual string GetNumberFormat(LayananType type, bool isPermit)
    {
        return isPermit switch
        {
            // FALSE IS FOR NOMOR PERMOHONAN
            false => type switch
            {
                LayananType.BaPembangunanTersus => "MARITIMHUB/{0}/{1}/TERSUS/PB/BA/{2}",
                LayananType.BaPengembanganTersus => "MARITIMHUB/{0}/{1}/TERSUS/PG/BA/{2}",
                LayananType.BaPengoperasianTersus => "MARITIMHUB/{0}/{1}/TERSUS/PO/BA/{2}",
                LayananType.BaPenyesuaianTersus => "MARITIMHUB/{0}/{1}/TERSUS/PY/BA/{2}",
                LayananType.BaPerpanjanganPengoperasianTersus => "MARITIMHUB/{0}/{1}/TERSUS/JO/BA/{2}",
                LayananType.BaPerpanjanganPembangunanTersus => "MARITIMHUB/{0}/{1}/TERSUS/JB/BA/{2}",
                LayananType.BaPerpanjanganPengembanganTersus => "MARITIMHUB/{0}/{1}/TERSUS/JG/BA/{2}",
                LayananType.PembangunanTersus => "MARITIMHUB/{0}/{1}/TERSUS/PB/{2}",
                LayananType.PengembanganTersus => "MARITIMHUB/{0}/{1}/TERSUS/PG/{2}",
                LayananType.PengoperasianTersus => "MARITIMHUB/{0}/{1}/TERSUS/PO/{2}",
                LayananType.PenyesuaianTersus => "MARITIMHUB/{0}/{1}/TERSUS/PY/{2}",
                LayananType.PerpanjanganPengoperasianTersus => "MARITIMHUB/{0}/{1}/TERSUS/JO/{2}",
                LayananType.PerpanjanganPembangunanTersus => "MARITIMHUB/{0}/{1}/TERSUS/JB/{2}",
                LayananType.PerpanjanganPengembanganTersus => "MARITIMHUB/{0}/{1}/TERSUS/JG/{2}",

                LayananType.BaPembangunanTuks => "MARITIMHUB/{0}/{1}/TUKS/PB/BA/{2}",
                LayananType.BaPengembanganTuks => "MARITIMHUB/{0}/{1}/TUKS/PG/BA/{2}",
                LayananType.BaPengoperasianTuks => "MARITIMHUB/{0}/{1}/TUKS/PO/BA/{2}",
                LayananType.BaPenyesuaianTuks => "MARITIMHUB/{0}/{1}/TUKS/PY/BA/{2}",
                LayananType.BaPerpanjanganPengoperasianTuks => "MARITIMHUB/{0}/{1}/TUKS/JO/BA/{2}",
                LayananType.BaPerpanjanganPembangunanTuks => "MARITIMHUB/{0}/{1}/TUKS/JB/BA/{2}",
                LayananType.BaPerpanjanganPengembanganTuks => "MARITIMHUB/{0}/{1}/TUKS/JG/BA/{2}",
                LayananType.PembangunanTuks => "MARITIMHUB/{0}/{1}/TUKS/PB/{2}",
                LayananType.PengembanganTuks => "MARITIMHUB/{0}/{1}/TUKS/PG/{2}",
                LayananType.PengoperasianTuks => "MARITIMHUB/{0}/{1}/TUKS/PO/{2}",
                LayananType.PenyesuaianTuks => "MARITIMHUB/{0}/{1}/TUKS/PY/{2}",
                LayananType.PerpanjanganPengoperasianTuks => "MARITIMHUB/{0}/{1}/TUKS/JO/{2}",
                LayananType.PerpanjanganPembangunanTuks => "MARITIMHUB/{0}/{1}/TUKS/JB/{2}",
                LayananType.PerpanjanganPengembanganTuks => "MARITIMHUB/{0}/{1}/TUKS/JG/{2}",

                LayananType.Siukak => "MARITIMHUB/{0}/{1}/SIUKAK/{2}",
                LayananType.Salvage => "MARITIMHUB/{0}/{1}/PBA/SALVAGE/{2}",
                LayananType.KerjaKeruk => "MARITIMHUB/{0}/{1}/KERUK/KJ/{2}",
                LayananType.PerpanjanganKerjaKeruk => "MARITIMHUB/{0}/{1}/KERUK/PJ/{2}",
                LayananType.KerjaReklamasi => "MARITIMHUB/{0}/{1}/REKLAMASI/KJ/{2}",
                LayananType.PerpanjanganKerjaReklamasi => "MARITIMHUB/{0}/{1}/REKLAMASI/PJ/{2}",
                LayananType.KerjaKerukReklamasi => "MARITIMHUB/{0}/{1}/KERUKREKLAMASI/KJ/{2}",
                LayananType.PemanfaatanGarisPantai => "MARITIMHUB/{0}/{1}/GP/PEMANFAATAN/{2}",
                LayananType.PerpanjanganKerjaKerukReklamasi => "MARITIMHUB/{0}/{1}/KERUKREKLAMASI/PJ/{2}",
                LayananType.PembangunanInstalasiPerairan => "MARITIMHUB/{0}/{1}/PBA/PEMBANGUNAN/{2}",
                LayananType.PembongkaranInstalasiPerairan => "MARITIMHUB/{0}/{1}/PBA/PEMBONGKARAN/{2}",
                LayananType.Sutt => "MARITIMHUB/{0}/{1}/PBA/SUTT/{2}",
                LayananType.PemanfaatanInstalasiPerairan => "MARITIMHUB/{0}/{1}/PBA/PERPANJANGAN/{2}",
                LayananType.Rso => "MARITIMHUB/{0}/{1}/RSO/{2}",
                LayananType.Eblanko => "MARITIMHUB/{0}/{1}/EBLANKO/{2}",
                _ => throw new NotImplementedException(string.Format("No permohonan number format for layanan type {0}", type))
            },
            // TRUE IS FOR NOMOR IZIN
            true => type switch
            {
                LayananType.BaPembangunanTersus => "EDJPL/{0}/{1}/TERSUS/PB/BA/{2}",
                LayananType.BaPengembanganTersus => "EDJPL/{0}/{1}/TERSUS/PG/BA/{2}",
                LayananType.BaPengoperasianTersus => "EDJPL/{0}/{1}/TERSUS/PO/BA/{2}",
                LayananType.BaPenyesuaianTersus => "EDJPL/{0}/{1}/TERSUS/PY/BA/{2}",
                LayananType.BaPerpanjanganPengoperasianTersus => "EDJPL/{0}/{1}/TERSUS/JO/BA/{2}",
                LayananType.BaPerpanjanganPembangunanTersus => "EDJPL/{0}/{1}/TERSUS/JB/BA/{2}",
                LayananType.BaPerpanjanganPengembanganTersus => "EDJPL/{0}/{1}/TERSUS/JG/BA/{2}",
                LayananType.PembangunanTersus => "EDJPL/{0}/{1}/TERSUS/PB/{2}",
                LayananType.PengembanganTersus => "EDJPL/{0}/{1}/TERSUS/PG/{2}",
                LayananType.PengoperasianTersus => "EDJPL/{0}/{1}/TERSUS/PO/{2}",
                LayananType.PenyesuaianTersus => "EDJPL/{0}/{1}/TERSUS/PY/{2}",
                LayananType.PerpanjanganPengoperasianTersus => "EDJPL/{0}/{1}/TERSUS/JO/{2}",
                LayananType.PerpanjanganPembangunanTersus => "EDJPL/{0}/{1}/TERSUS/JB/{2}",
                LayananType.PerpanjanganPengembanganTersus => "EDJPL/{0}/{1}/TERSUS/JG/{2}",

                LayananType.BaPembangunanTuks => "EDJPL/{0}/{1}/TUKS/PB/BA/{2}",
                LayananType.BaPengembanganTuks => "EDJPL/{0}/{1}/TUKS/PG/BA/{2}",
                LayananType.BaPengoperasianTuks => "EDJPL/{0}/{1}/TUKS/PO/BA/{2}",
                LayananType.BaPenyesuaianTuks => "EDJPL/{0}/{1}/TUKS/PY/BA/{2}",
                LayananType.BaPerpanjanganPengoperasianTuks => "EDJPL/{0}/{1}/TUKS/JO/BA/{2}",
                LayananType.BaPerpanjanganPembangunanTuks => "EDJPL/{0}/{1}/TUKS/JB/BA/{2}",
                LayananType.BaPerpanjanganPengembanganTuks => "EDJPL/{0}/{1}/TUKS/JG/BA/{2}",
                LayananType.PembangunanTuks => "EDJPL/{0}/{1}/TUKS/PB/{2}",
                LayananType.PengembanganTuks => "EDJPL/{0}/{1}/TUKS/PG/{2}",
                LayananType.PengoperasianTuks => "EDJPL/{0}/{1}/TUKS/PO/{2}",
                LayananType.PenyesuaianTuks => "EDJPL/{0}/{1}/TUKS/PY/{2}",
                LayananType.PerpanjanganPengoperasianTuks => "EDJPL/{0}/{1}/TUKS/JO/{2}",
                LayananType.PerpanjanganPembangunanTuks => "EDJPL/{0}/{1}/TUKS/JB/{2}",
                LayananType.PerpanjanganPengembanganTuks => "EDJPL/{0}/{1}/TUKS/JG/{2}",

                LayananType.Siukak => "EDJPL/{0}/{1}/SIUKAK/{2}",
                LayananType.Salvage => "EDJPL/{0}/{1}/PBA/SALVAGE/{2}",
                LayananType.KerjaKeruk => "EDJPL/{0}/{1}/KERUK/KJ/{2}",
                LayananType.PerpanjanganKerjaKeruk => "EDJPL/{0}/{1}/KERUK/PJ/{2}",
                LayananType.KerjaReklamasi => "EDJPL/{0}/{1}/REKLAMASI/KJ/{2}",
                LayananType.PerpanjanganKerjaReklamasi => "EDJPL/{0}/{1}/REKLAMASI/PJ/{2}",
                LayananType.KerjaKerukReklamasi => "EDJPL/{0}/{1}/KERUKREKLAMASI/KJ/{2}",
                LayananType.PemanfaatanGarisPantai => "EDJPL/{0}/{1}/GP/PEMANFAATAN/{2}",
                LayananType.PerpanjanganKerjaKerukReklamasi => "EDJPL/{0}/{1}/KERUKREKLAMASI/PJ/{2}",
                LayananType.PembangunanInstalasiPerairan => "EDJPL/{0}/{1}/PBA/PEMBANGUNAN/{2}",
                LayananType.PembongkaranInstalasiPerairan => "EDJPL/{0}/{1}/PBA/PEMBONGKARAN/{2}",
                LayananType.Sutt => "EDJPL/{0}/{1}/PBA/SUTT/{2}",
                LayananType.PemanfaatanInstalasiPerairan => "EDJPL/{0}/{1}/PBA/PERPANJANGAN/{2}",
                LayananType.Rso => "EDJPL/{0}/{1}/RSO/{2}",
                LayananType.Eblanko => "EDJPL/{0}/{1}/EBLANKO/{2}",
                _ => throw new NotImplementedException(string.Format("No permit number format for layanan type {0}", type))
            }
        };
    }

    protected void HandleCounterConcurrencyException(DbUpdateConcurrencyException ex)
    {
        foreach (var entry in ex.Entries)
        {
            if (entry.Entity is LayananCounter)
            {
                var proposedValues = entry.CurrentValues;
                var databaseValues = entry.GetDatabaseValues();
                var originalValues = entry.OriginalValues;

                foreach (var property in proposedValues.Properties)
                {
                    var proposedValue = proposedValues[property];
                    var databaseValue = databaseValues[property];
                    var originalValue = originalValues[property];

                    if (property.Name == "Counter")
                    {
                        var newValue = (long)databaseValue + (long)proposedValue - (long)originalValue;
                        proposedValues[property] = newValue;
                    }
                }

                // Refresh original values to bypass next concurrency check
                entry.OriginalValues.SetValues(databaseValues);
            }
            else
            {
                throw new NotSupportedException(
                    "Don't know how to handle concurrency conflicts for "
                    + entry.Metadata.Name);
            }
        }
    }
}
