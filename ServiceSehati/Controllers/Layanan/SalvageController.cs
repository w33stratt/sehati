using AutoMapper;
using FluentValidation;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Diagnostics.HealthChecks;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using MicrovacWebCore.Helpers;
using Model;
using Model.Camunda;
using Model.Common;
using Model.Constant;
using Model.Dto;
using Model.Job;
using Model.Layanan;
using Model.Layanan.Dto;
using Model.Layanan.Salvage;
using Model.Layanan.Salvage.Dto;
using Model.Oss;
using Model.Report;
using Model.Simponi;
using Newtonsoft.Json;
using ServiceSehati.Data;
using ServiceSehati.Exceptions;
using ServiceSehati.Helpers;
using ServiceSehati.Mediators;
using ServiceSehati.Security;
using ServiceSehati.Services;
using ServiceSehati.Services.Factories;
using ServiceSehati.Services.Interfaces;
using ServiceSehati.Storage;
using ServiceSehati.Validators;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using Zeebe.Client.Api.Responses;

namespace ServiceSehati.Controllers;

// # salvage (controller), # controller sb
[Produces("application/json")]
[Route("api/v1/pba/salvage")]
[Authorize(Policy = "Bearer")]
public class SalvageController : CrudControllerAsync<Salvage, long>
{
    private const string publicUploadPath = "Assets/Salvage/Public";
    private const string privateUploadPath = "Assets/Salvage/Private";

    private readonly ILogger<SalvageController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly IConfiguration configuration;
    private readonly UserResolverService userResolverService;
    private readonly IDocumentService documentService;
    private readonly IMapper mapper;
    private readonly IMediator mediator;
    private readonly IJobService jobService;
    private readonly IStorageService storageService;

    private readonly SehatiUploadController uploadController;

    private readonly LayananType layananType = LayananType.Salvage;
    private readonly ILayananService<Salvage, SalvageStatus, SalvageTransaction, SalvageNote> layananService;
    private readonly ILayananEvaluatorService<Salvage, SalvageEvaluator, SalvageChecklist> layananEvaluatorService;
    private readonly ILayananPaymentService<Salvage, SalvageBilling> layananPaymentService;
    private readonly ILayananOssService<Salvage> layananOssService;

    public SalvageController(
        SehatiDbContext dbContext,
        IAuthorizationService authorizationService,
        IConfiguration configuration,
        UserResolverService userResolverService,
        IDocumentService documentService,
        IJobService jobService,
        IMapper mapper,
        IMediator mediator,
        IStorageService storageService,
        SehatiUploadController uploadController,
        LayananServiceFactory layananServiceFactory,
        LayananOssServiceFactory layananOssServiceFactory,
        LayananEvaluatorServiceFactory layananEvaluatorServiceFactory,
        LayananPaymentServiceFactory layananPaymentServiceFactory
    ) : base(dbContext)
    {
        this.authorizationService = authorizationService;
        this.configuration = configuration;
        this.userResolverService = userResolverService;
        this.documentService = documentService;
        this.jobService = jobService;
        this.mapper = mapper;
        this.mediator = mediator;
        this.storageService = storageService;
        this.uploadController = uploadController;
        this.uploadController.uploadPath = publicUploadPath;

        layananService = layananServiceFactory.Create<
            Salvage,
            SalvageStatus,
            SalvageTransaction,
            SalvageNote
            >(layananType);
        layananEvaluatorService = layananEvaluatorServiceFactory.Create<Salvage, SalvageEvaluator, SalvageChecklist>(layananType);
        layananPaymentService = layananPaymentServiceFactory.Create<Salvage, SalvageBilling>(layananType);
        layananOssService = layananOssServiceFactory.Create<Salvage>(layananType);
    }

    
    [Authorize(Policy = SehatiPrivilege.ReadSalvage)]
    public override Task<IList<Salvage>> GetAllAsync()
    {
        return base.GetAllAsync();
    }

    [Authorize(Policy = SehatiPrivilege.ReadSalvage)]
    public override Task<Salvage> GetAsync(long id)
    {
        return base.GetAsync(id);
    }

    [Authorize(Policy = SehatiPrivilege.ReadSalvage)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    public override async Task<long> PostAsync([FromBody] Salvage model)
    {
        throw new NotImplementedException();
    }

    public override async Task<long> PutAsync([FromBody] Salvage model)
    {

        Salvage permit = await GetPermitForPartialUpdateAsync(model.Id, taskDefinitionId: null);

        if (permit.ProcessInstanceKey == null)
        {
            var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
            if (!authorizationResult.Succeeded)
                throw new ForbiddenException();
        }

        if (permit.LastStatus == SalvageStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == SalvageStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        if (permit.ProcessInstanceKey != null)
        {
            var allowUpdate = await IsInstanceOnTasksAsync(permit.ProcessInstanceKey?.ToString(), new List<string>() {
                SalvageTask.EvaluatorApproval,
            });

            if (allowUpdate)
            {
                bool isAdmin = userResolverService.IsAdministrator();
                bool isEvaluator = userResolverService.GetRoles().Find(role => role == SehatiRole.SalvageEvaluator) != null;
                if (!(isEvaluator || isAdmin))
                {
                    throw new ForbiddenException();
                }
            }
            else
            {
                throw new ForbiddenException();
            }
        }

        // VALIDATION
        #region validation
        var validator = new UpdateSalvageValidator(SalvageValidatorType.FormPemohon, validateDocuments: true);
        await validator.ValidateAndThrowAsync(model);
        #endregion

        var permitId = await UpdateAsync(permit, model);
        return permitId;
    }

    public override async Task<long> DeleteAsync(long id)
    {
        throw new NotImplementedException();
    }


    [HttpGet("{id}/note")]
    public async Task<IList<SalvageNote>> GetAllNotesAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSalvageRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var nib = userResolverService.GetNib();
        return await layananService.GetAllNotesAsync(id, nib == null ? null : true);
    }

    [HttpPost("{id}/note")]
    public async Task<SalvageNote> CreateNoteAsync(long id, [FromBody] SalvageNote model)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSalvageRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (string.IsNullOrWhiteSpace(model.Note))
            throw new BadRequestException("Note tidak ada.");

        var author = userResolverService.GetFullName();
        var note = layananService.GetNoteModel(permit, permit.LastStatus.Value, model.Note, author, false, false);
        dbContext.Add(note);
        await dbContext.SaveChangesAsync();
        return note;
    }

    [HttpGet("{id}/transaction/last")]
    public async Task<SalvageTransaction> GetLastTransactionAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSalvageRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var statuses = GetQueryStrings<int>("st");
        var transaction = await dbContext.Set<SalvageTransaction>()
            .Where(e => e.FkEntityId == id && statuses.Contains((int)e.Status))
            .OrderByDescending(e => e.Id)
            .AsNoTracking()
            .FirstOrDefaultAsync();

        return transaction;
    }

    // # assign
    [HttpPost("{id}/assign-evaluator")]
    [Authorize(Policy = SehatiRole.SalvageCoordinator)]
    public async Task<IActionResult> AssignEvaluatorAsync(long id, [FromBody] AssignEvaluatorDto model)
    {
        var permit = await dbContext.Set<Salvage>().Where(e => e.Id == id)
            .Select(e => new Salvage() {
                ProcessInstanceKey = e.ProcessInstanceKey,
                LastStatus = e.LastStatus,
            })
            .FirstAsync();
        var processInstanceKey = permit?.ProcessInstanceKey;

        if (model.EmployeeUserIds.Count == 0)
            throw new BadRequestException("Harap lengkapi evaluator.");

        if (permit.LastStatus == SalvageStatus.Revised || permit.LastStatus == SalvageStatus.Submitted)
        {
            await layananEvaluatorService.AssignEvaluatorAsync(id, model);
        }
        else
        {
            throw new ForbiddenException();
        }

        if (processInstanceKey != null)
        {
            await layananService.UpdateVariablesAsync(processInstanceKey.Value, JsonConvert.SerializeObject(new { evaluator_user_ids = model.EmployeeUserIds }));
        }

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("upload/file")]
    [HttpPut("upload/file")]
    [Authorize(Policy = SehatiPrivilege.ReadSalvage)]
    public async Task<Upload> UploadFileAsync([FromForm] UploadFileDto model)
    {
        var upload = await uploadController.UploadFileAsync(model, "application/pdf");
        return upload;
    }

    [HttpGet("download/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    [Authorize(Policy = SehatiPrivilege.ReadSalvage)]
    public async Task<FileStreamResult> DownloadAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }

    [HttpGet("download/private/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    [NotGenerated]
    [Authorize(Policy = SehatiPrivilege.ReadSalvageInternal)]
    public async Task<FileStreamResult> DownloadPrivateAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        uploadController.uploadPath = privateUploadPath;
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }

    [HttpGet("mock")]
    public async Task MockAsync()
    {
        var layananCode = await dbContext.Set<LayananCode>().FirstAsync(e => e.Type == LayananType.Salvage);
        var receiveNibData = await MockDataHelper.MockOssRequestAsync(layananCode);
        receiveNibData.Data.Nib = userResolverService.GetNib() ?? "9120309310613";
        await layananOssService.ReceiveNibAsync(receiveNibData);
    }

    // # preview
    [HttpGet("{id}/preview")]
    [AllowAnonymous]
    public async Task<FileStreamResult> PreviewAsync(long id)
    {
        var permitQuery = (IQueryable<Salvage>)dbContext.Set<Salvage>();
        permitQuery = ApplyReportQuery(permitQuery);
        permitQuery = permitQuery.AsNoTracking();
        var permit = await permitQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSalvageInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var requestDto = mapper.Map<SalvageGeneratePermitRequestDto>(permit);

        // report data
        requestDto.PermitDate = null;

        var documentStream = await documentService.GenerateSalvagePermitAsync(requestDto, 11);
        return new FileStreamResult(documentStream, "application/pdf");
    }

    // # submit, # kirim
    [HttpGet("{id}/submit")]
    public async Task<long> SubmitAsync(long id)
    {
        var permit = await dbContext.Set<Salvage>()
            .Include(e => e.Owner)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (permit.ProcessInstanceKey != null)
            throw new BadRequestException("Permohonan ini sudah diajukan.");
        if (permit.LastStatus == SalvageStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        // VALIDATION
        #region validation
        var validator = new UpdateSalvageValidator(SalvageValidatorType.FormPemohon, validateDocuments: false);
        await validator.ValidateAndThrowAsync(permit);
        #endregion

        IProcessInstanceResponse response = null;

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            string kodeSatker = SehatiCommon.DirektoratKesatuanPenjagaanLautDanPantaiSatkerCode;
            bool isPermit = false;

            permit.Number = string.IsNullOrWhiteSpace(permit.Number)
                ? await layananService.GetNumberAsync(LayananType.Salvage, kodeSatker, isPermit)
                : permit.Number;

            var variables = new Dictionary<string, object>
            {
                { "id", id },
                { "type", LayananType.Salvage },
                { "number", permit.Number },
                { "oss_license_id", permit.OssLicenseId },
                { "nib", permit.FkCompanyId },
            };

            response = await layananService.StartWorkflowInstance(SehatiBpmn.Salvage, JsonConvert.SerializeObject(variables));

            permit.PermitNumber = null;
            permit.SubmissionDate = DateTime.UtcNow;
            permit.ProcessInstanceKey = response.ProcessInstanceKey;
            permit.ProcessInstanceVersion = response.Version;
            permit.LastStatus = SalvageStatus.Submitted;

            // ASSIGN EVALUATOR
            var evaluator = await dbContext.Set<SalvageEvaluator>()
                .Include(e => e.Evaluator).ThenInclude(e => e.Employee)
                .Where(e => e.FkEntityId == id)
                .FirstOrDefaultAsync();

            SehatiUser evaluatorUser = evaluator?.Evaluator;
            if (evaluator == null)
            {
                evaluatorUser = await layananEvaluatorService.GetLeastTaskedEvaluatorAsync(SehatiRole.SalvageEvaluator, 14);
                if (evaluatorUser == null)
                    throw new BadRequestException("Tidak ada evaluator aktif.");
                evaluator = new SalvageEvaluator { FkEntityId = permit.Id, FkEvaluatorId = evaluatorUser.Id };
                await layananService.UpdateVariablesAsync(permit.ProcessInstanceKey.Value, JsonConvert.SerializeObject(new { evaluator_user_ids = new List<string> { evaluatorUser.Id } }));
                dbContext.Add(evaluator);
            }

            var trans = layananService.GetTransactionModel(permit, SalvageStatus.Submitted);

            dbContext.Add(trans);
            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            _ = layananOssService.SendLicenseStatusAsync(permit, permit.FkCompanyId, evaluatorUser.Employee.Nip, evaluatorUser.Employee.Name, OssLicenseStatus.Submit);
            await mediator.Publish(new LayananSubmittedEvent { Number = permit.Number, LayananType = layananType, Company = permit.Owner });
            await mediator.Publish(new SalvageTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SalvageStatus.ApprovedByEvaluator });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, LayananType = layananType, ApplicantId = permit.FkOwnerId, Status = ((int)SalvageStatus.Submitted).ToString() });

            return response.ProcessInstanceKey;
        }
        catch (Exception)
        {
            if (response != null)
                await layananService.CancelWorkflowInstance(response.ProcessInstanceKey);
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # checklist (list)
    [HttpGet("{id}/checklist")]
    public async Task<List<SalvageChecklist>> GetAllChecklistsAsync(long id)
    {
        return await layananEvaluatorService.GetAllChecklistsAsync(id);
    }

    // # checklist (submit)
    [HttpPost("{id}/checklist")]
    public async Task<IActionResult> UpdateChecklistsAsync(long id, [FromBody] List<SalvageChecklist> checklists)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSalvageInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await layananEvaluatorService.UpdateChecklistsAsync(id, layananType, checklists);
        return Ok(new RequestResult() { Message = "Success" });
    }

    // # expired
    [HttpPost("{id}/expired-months")]
    [Authorize(Policy = SehatiRole.SalvageEvaluator)]
    public async Task<IActionResult> UpdateExpiredMonthsAsync(long id, [FromBody] int? permitExpiredMonths)
    {
        throw new NotImplementedException();

        var permit = await dbContext.Set<Salvage>().FirstAsync(e => e.Id == id);
        if (permitExpiredMonths.HasValue)
        {
            permit.PermitExpiredMonths = permitExpiredMonths.Value;
            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
        }
        return Ok(new RequestResult() { Message = "Success" });
    }

    // # expired (duration)
    [HttpPost("{id}/expired-duration")]
    [Authorize(Policy = SehatiRole.SalvageEvaluator)]
    public async Task<IActionResult> UpdateExpiredDurationAsync(long id, [FromBody] PermitExpiredDurationDto model)
    {
        var permit = await dbContext.Set<Salvage>().FirstAsync(e => e.Id == id);
        bool hasChanges = false;
        var taskDefinitionId = SalvageTask.EvaluatorApproval;

        // VALIDATE
        #region validationn
        if (permit.LastStatus == SalvageStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == SalvageStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        bool allowFormUpdate = await IsInstanceOnTaskAsync(permit.ProcessInstanceKey?.ToString(), taskDefinitionId);

        if (!allowFormUpdate)
            throw new ForbiddenException();
        #endregion

        if (model.Months.HasValue)
        {
            permit.PermitExpiredMonths = model.Months.Value;
            hasChanges = true;
        }
        if (model.Weeks.HasValue)
        {
            permit.PermitExpiredWeeks = model.Weeks.Value;
            hasChanges = true;
        }
        if (model.Days.HasValue)
        {
            permit.PermitExpiredDays = model.Days.Value;
            hasChanges = true;
        }

        if (hasChanges)
        {
            var now = DateHelper.GetUtcToday(DateTime.Now);
            var defaultExpiredDate = now.AddYears(5);
            var inputExpiredDate = now.AddMonths(permit.PermitExpiredMonths ?? 0)
                    .AddDays((permit.PermitExpiredWeeks ?? 0) * 7)
                    .AddDays(permit.PermitExpiredDays ?? 0);

            if (inputExpiredDate > defaultExpiredDate)
            {
                throw new BadRequestException("Waktu Berlaku Izin maksimal 5 tahun.");
            }

            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
        }

        return Ok(new RequestResult() { Message = "Success" });
    }

    // # evaluator
    [HttpGet("task/evaluator/approval")]
    [Authorize(Policy = SehatiRole.SalvageEvaluator)]
    public async Task<PaginatedResult<Salvage>> GetAllEvaluatorApprovalTasksAsync()
    {
        var isAdmin = userResolverService.IsAdministrator();
        var userId = userResolverService.GetNameIdentifier();
        List<string> evaluatorUserIds = isAdmin ? null : [userId];

        Queries["taskDefinitionId"] = SalvageTask.EvaluatorApproval;
        var result = await GetAllByTaskAsync(evaluatorUserIds);
        return result;
    }

    // # coordinator
    [HttpGet("task/coordinator/approval")]
    [Authorize(Policy = SehatiRole.SalvageCoordinator)]
    public async Task<PaginatedResult<Salvage>> GetAllCoordinatorApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = SalvageTask.CoordinatorApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    // # kasubdit
    [HttpGet("task/kasubdit/approval")]
    [Authorize(Policy = SehatiRole.SalvageKasubdit)]
    public async Task<PaginatedResult<Salvage>> GetAllKasubditApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = SalvageTask.KasubditApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    // # direktur
    [HttpGet("task/direktur/approval")]
    [Authorize(Policy = SehatiRole.SalvageDirektur)]
    public async Task<PaginatedResult<Salvage>> GetAllDirekturApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = SalvageTask.DirekturApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    // # approve evaluator
    [HttpPost("{id}/evaluator/approve")]
    [Authorize(Policy = SehatiRole.SalvageEvaluator)]
    public async Task<IActionResult> ApproveEvaluatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<Salvage>()
            .Include(e => e.Evaluators)
            .Include(e => e.Checklists)
            .Include(e => e.Coordinates)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSalvageInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), SalvageTask.EvaluatorApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        await ValidateEvaluatorApproval(permit, model);

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = SalvageStatus.ApprovedByEvaluator;

            var isRevision = await dbContext.Set<SalvageTransaction>()
               .Where(e => e.Status == SalvageStatus.ReturnedByDirektur)
               .Where(e => e.FkEntityId == id)
               .AnyAsync();
            var nextStatusNumber = isRevision ? (int)SalvageStatus.ApprovedByKasubdit : (int)SalvageStatus.ApprovedByCoordinator;

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "is_revision", Value = JsonConvert.SerializeObject(isRevision) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, ReviseAsync, RejectAsync, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new SalvageTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = nextStatusNumber, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # form evaluator
    [HttpPost("{id}/evaluator/form")]
    [Authorize(Policy = SehatiRole.SalvageEvaluator)]
    public async Task<IActionResult> UpdateEvaluatorFormAsync(long id, [FromBody] Salvage model)
    {
        var taskDefinitionId = SalvageTask.EvaluatorApproval;
        Salvage permit = await GetPermitForPartialUpdateAsync(model.Id, taskDefinitionId);


        // validate

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSalvageInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        bool allowFormUpdate = await IsInstanceOnTaskAsync(permit.ProcessInstanceKey?.ToString(), taskDefinitionId);

        if (!allowFormUpdate)
            throw new ForbiddenException();
        if (permit.LastStatus == SalvageStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == SalvageStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        var validator = new UpdateSalvageValidator(SalvageValidatorType.FormEvaluator, validateDocuments: false);
        await validator.ValidateAndThrowAsync(model);


        PartialUpdate(permit, model, taskDefinitionId);
        dbContext.Update(permit);
        await dbContext.SaveChangesAsync();

        return Ok(new RequestResult() { Message = "Success" });
    }

    // # approve coordinator
    [HttpPost("{id}/coordinator/approve")]
    [Authorize(Policy = SehatiRole.SalvageCoordinator)]
    public async Task<IActionResult> ApproveCoordinatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status != ApprovalStatus.Approve && model.Status != ApprovalStatus.Return)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<Salvage>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), SalvageTask.CoordinatorApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = SalvageStatus.ApprovedByCoordinator;
            var returnStatus = SalvageStatus.ReturnedByCoordinator;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_coordinator", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new SalvageTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SalvageStatus.ApprovedByKasubdit, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve kasubdit
    [HttpPost("{id}/kasubdit/approve")]
    [Authorize(Policy = SehatiRole.SalvageKasubdit)]
    public async Task<IActionResult> ApproveKasubditAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status != ApprovalStatus.Approve && model.Status != ApprovalStatus.Return)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<Salvage>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), SalvageTask.KasubditApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = SalvageStatus.ApprovedByKasubdit;
            var returnStatus = SalvageStatus.ReturnedByKasubdit;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_kasubdit", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new SalvageTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SalvageStatus.ApprovedByDirektur, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve direktur, # sign
    [HttpPost("{id}/approve")]
    [Authorize(Policy = SehatiRole.SalvageDirektur)]
    public async Task<IActionResult> ApproveAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permitQuery = (IQueryable<Salvage>)dbContext.Set<Salvage>();
        permitQuery = ApplyReportQuery(permitQuery);
        permitQuery = permitQuery
            .Include(e => e.Checklists)
            .Where(e => e.Id == id);

        var permit = await permitQuery.FirstAsync();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), SalvageTask.DirekturApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        var signer = await dbContext.Set<Employee>().FirstAsync(e => e.Nik == userResolverService.GetNik());

        if (model.Status == ApprovalStatus.Approve && string.IsNullOrWhiteSpace(permit.PermitNumber))
        {
            permit.PermitDate = DateHelper.GetUtcToday(DateTime.Now);

            var defaultExpiredDate = permit.PermitDate.Value.AddYears(5);
            var allExpiredDates = new List<DateTime> { 
                defaultExpiredDate,
                permit.PermitDate.Value
                    .AddMonths(permit.PermitExpiredMonths ?? 0)
                    .AddDays((permit.PermitExpiredWeeks ?? 0) * 7)
                    .AddDays(permit.PermitExpiredDays ?? 0)
             };

            permit.PermitExpiredDate = allExpiredDates.Min();

            var sendLicenseResponse = await layananOssService.SendLicenseAsync(permit, permit.FkCompanyId, signer, null, true);
            var permitNumber = sendLicenseResponse.Data.LicenseNumber;
            permit.PermitNumber = permitNumber;
            permit.OssLicenseNumber = permitNumber;

            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
        }

        var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var processInstanceKey = permit.ProcessInstanceKey.Value;
            var processInstanceVersion = permit.ProcessInstanceVersion.Value;
            var defaultStatus = SalvageStatus.ApprovedByDirektur;
            var returnStatus = SalvageStatus.ReturnedByDirektur;

            var status = await layananService.HandleApprovalAsync(permit, model.Status, defaultStatus, returnStatus);
            permit.LastStatus = status;
            var trans = layananService.GetTransactionModel(permit, status);

            if (!string.IsNullOrWhiteSpace(model.Note))
            {
                var author = userResolverService.GetFullName();
                var note = layananService.GetNoteModel(permit, status, model.Note, author, false, true);
                dbContext.Add(note);
            }

            if (model.Status == ApprovalStatus.Approve)
            {
                var (document, esignLog) = await GenerateDocumentAsync(permit, signer, model.Passphrase);
                dbContext.Add(document);
                dbContext.Add(esignLog);
            }

            dbContext.Add(trans);
            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();

            List<VariableInputDto> variables = [
                new() { Name = "is_approved_direktur", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            if (model.Status == ApprovalStatus.Approve || model.Status == ApprovalStatus.Return)
            {
                var completeRequest = new TaskCompleteRequestDto { Variables = variables };
                await layananService.Complete(model.TaskId, completeRequest);
            }
            else
            {
                await layananService.CancelWorkflowInstance(processInstanceKey);
            }

            await transaction.CommitAsync();
            transaction.Dispose();

            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });
            if (model.Status == ApprovalStatus.Return)
            {
                await mediator.Publish(new SalvageTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SalvageStatus.ApprovedByEvaluator, ApprovalStatus = model.Status });
            }

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (EsignException<SalvageEsignLog> ex)
        {
            await transaction.RollbackAsync();
            transaction.Dispose();

            dbContext.Add(ex.EsignLog);
            await dbContext.SaveChangesAsync();
            throw;
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            transaction.Dispose();
            throw;
        }
    }

    // # invoice
    [HttpGet("{id}/invoice/generate")]
    public async Task<long> GenerateInvoiceAsync(long id)
    {
        var permit = await dbContext.Set<Salvage>()
            .Include(e => e.Owner).ThenInclude(e => e.Region)
            .Include(e => e.Payment).ThenInclude(e => e.PaymentDetails).ThenInclude(e => e.Tariff)
            .Include(e => e.Billings).ThenInclude(e => e.Billing)
            .Where(e => e.Id == id)
            .FirstAsync();

        var billingId = GetQueryString<long?>("billingId");
        if (!billingId.HasValue)
            billingId = permit.Billings.Select(e => e.Billing)
                .Where(e => e.PaidDate == null)
                .OrderByDescending(e => e.Id)
                .Select(e => e.Id)
                .First();

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var document = await GenerateInvoiceDocumentAsync(permit, billingId.Value);
            var trans = layananService.GetTransactionModel(permit, SalvageStatus.InvoiceGenerated);
            permit.LastStatus = SalvageStatus.InvoiceGenerated;

            dbContext.Add(document);
            dbContext.Add(trans);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            _ = await layananOssService.SendLicenseStatusAsync(permit, permit.FkCompanyId, string.Empty, string.Empty, OssLicenseStatus.InvoiceTerbit);
            await mediator.Publish(new InvoiceGeneratedEvent { Number = permit.Number, LayananType = layananType, Company = permit.Owner });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return document.Id;
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }

    }

    // # receipt
    [HttpGet("{id}/receipt/generate")]
    public async Task<long> GenerateReceiptAsync(long id)
    {
        var permit = await dbContext.Set<Salvage>()
            .Include(e => e.Owner)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Payment).ThenInclude(e => e.PaymentDetails).ThenInclude(e => e.Tariff)
            .Include(e => e.Billings).ThenInclude(e => e.Billing)
            .Where(e => e.Id == id)
            .FirstAsync();

        var billingId = permit.Billings.Select(e => e.Billing)
            .Where(e => e.PaidDate != null)
            .OrderByDescending(e => e.Id)
            .Select(e => e.Id)
            .First();

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var document = await GenerateReceiptDocumentAsync(permit, billingId);
            dbContext.Add(document);

            await FinalizePermitAsync(permit);
            await dbContext.SaveChangesAsync();

            var permitDocument = permit.Documents.First(e => e.Type == SalvageDocumentType.SuratIjin);
            var fileUrl = configuration["Host"] + "/api/v1/pba/salvage/download/private/" + permitDocument.Upload.Url;

            // TODO: FOR DEMO PURPOSES, PLEASE CONSIDER AFTER DEMO!!!
            _ = await layananOssService.SendLicenseAsync(permit, permit.FkCompanyId, null, fileUrl, false);

            await transaction.CommitAsync();

            await mediator.Publish(new LayananApprovedEvent { Number = permit.Number, LayananType = layananType, Company = permit.Owner });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return document.Id;
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # billing
    [HttpGet("{id}/billing/generate")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<SimponiBilling> GenerateBillingAsync(long id)
    {
        var jobHealthStatus = await jobService.CheckHealthAsync();
        if (jobHealthStatus != HealthStatus.Healthy)
            throw new InternalServerErrorException("Service job is down.");

        var isManual = GetQueryString<bool?>("isManual");

        var permit = await dbContext.Set<Salvage>()
            .Include(e => e.Owner)
            .Include(e => e.Payment).ThenInclude(e => e.PaymentDetails).ThenInclude(e => e.Tariff)
            .Include(e => e.Payment).ThenInclude(e => e.Billings)
            .Include(e => e.Billings).ThenInclude(e => e.Billing)
            .Where(e => e.Id == id)
            .FirstAsync();

        using (var transaction = await dbContext.Database.BeginTransactionAsync())
        {
            try
            {
                if (permit.Payment != null)
                {
                    dbContext.RemoveRange(permit.Payment.PaymentDetails);
                    foreach (var paymentBilling in permit.Payment.Billings)
                        paymentBilling.Payment = null;
                }

                var utcNow = DateTime.UtcNow;
                var payment = await layananPaymentService.GenerateLayananPaymentAsync(permit, utcNow);
                permit.Payment = payment;
                var paymentRequest = layananPaymentService.GenerateLayananPaymentRequest(permit, utcNow);
                var invoiceNumber = await layananPaymentService.GetInvoiceNumberAsync(payment.SatkerCode, DateTime.Now.Year);
                paymentRequest.NoInvoice = invoiceNumber;

                var simponiBilling = await layananPaymentService.SendLayananBillingAsync(payment, paymentRequest);

                if (isManual.HasValue && isManual.Value)
                {
                    simponiBilling.IsManual = true;
                    await CancelAllBillingJobAsync(permit);
                }

                simponiBilling.FkPaymentId = payment.Id;

                dbContext.Add(simponiBilling);
                await dbContext.SaveChangesAsync();

                var billing = new SalvageBilling
                {
                    FkBillingId = simponiBilling.Id,
                    FkEntityId = permit.Id
                };

                var trans = layananService.GetTransactionModel(permit, SalvageStatus.BillingGenerated);
                permit.LastStatus = SalvageStatus.BillingGenerated;

                dbContext.Add(trans);
                dbContext.Add(billing);
                dbContext.Update(permit);
                await dbContext.SaveChangesAsync();

                await jobService.CheckBillingStatusWithRetryAsync(new CheckBillingStatusJobDto
                {
                    LayananType = LayananType.Salvage,
                    Id = permit.Id,
                    SimponiBillingCode = simponiBilling.Code
                });

                await transaction.CommitAsync();

                await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

                return simponiBilling;
            }
            catch (Exception)
            {
                await transaction.RollbackAsync();
                throw;
            }
        }
    }

    // # payment
    [HttpPost("{id}/billing/status")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<IActionResult> UpdateBillingStatusAsync(long id, [FromBody] UpdateBillingStatusDto model)
    {
        using (var transaction = await dbContext.Database.BeginTransactionAsync())
        {
            try
            {
                await layananPaymentService.UpdateBillingStatusAsync(model.Response);
                await layananService.SendMessageAsync(SalvageTask.PaidMessage, id.ToString(),
                    JsonConvert.SerializeObject(new { is_billing_status = "paid" })
                );
                await transaction.CommitAsync();
                return Ok(new RequestResult() { Message = "Success" });
            }
            catch (Exception)
            {
                await transaction.RollbackAsync();
                throw;
            }
        }
    }

    [HttpGet("{id}/billing/renew")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<IActionResult> RenewBillingAsync(long id)
    {
        var isManual = GetQueryString<bool?>("isManual");
        if (isManual.HasValue && isManual.Value)
        {
            await layananService.SendMessageAsync(SalvageTask.PaidMessage, id.ToString(),
                JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = true })
            );
        }
        else
        {
            var unpaidAutomaticBillings = await dbContext.Set<SalvageBilling>()
                .Include(e => e.Billing)
                .Where(e => e.FkEntityId == id)
                .Where(e => e.Billing.IsManual == false && e.Billing.PaidDate == null && e.Billing.JobCancellationDate == null)
                .AsNoTracking()
                .ToListAsync();

            if (unpaidAutomaticBillings.Count < 2)
                await layananService.SendMessageAsync(SalvageTask.PaidMessage, id.ToString(),
                    JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = false })
                );
        }

        return Ok(new RequestResult() { Message = "Success" });
    }

    // # get for form
    private async Task<Salvage> GetPermitForPartialUpdateAsync(long id, string taskDefinitionId)
    {
        var permitQuery = (IQueryable<Salvage>)dbContext.Set<Salvage>();

        // select item for partial update

        switch (taskDefinitionId)
        {
            case SalvageTask.EvaluatorApproval:
                permitQuery = permitQuery
                    .Include(e => e.Coordinates)
                    .Include(e => e.Documents.Where(d => d.Type == SalvageDocumentType.Lainnya));
                break;
            default:
                permitQuery = permitQuery
                    .Include(e => e.Vessels)
                    .Include(e => e.Coordinates)
                    .Include(e => e.Documents.Where(d => d.Type != SalvageDocumentType.Lainnya))
                    .Include(e => e.Auditors);
                break;
        }

        // common query
        permitQuery = permitQuery
            .Include(e => e.Evaluators)
            .Where(e => e.Id == id);

        var permit = await permitQuery.FirstAsync();

        return permit;
    }

    // # partial update
    private void PartialUpdate(Salvage permit, Salvage model, string taskDefinitionId)
    {
        switch (taskDefinitionId)
        {
            case SalvageTask.EvaluatorApproval:
                {
                    var documents = model.Documents.Where(x => x.Type == SalvageDocumentType.Lainnya);

                    // update collection data
                    dbContext.RemoveRange(permit.Documents);
                    dbContext.RemoveRange(permit.Coordinates);
                    permit.Documents.AddRange(documents);
                    permit.Coordinates.AddRange(model.Coordinates);

                    // update scalar data
                    permit.ActivityObject = model.ActivityObject;
                    permit.ActivityImplementation = model.ActivityImplementation;
                }
                break;
            default:
                {
                    var documents = model.Documents.Where(x => x.Type != SalvageDocumentType.Lainnya);

                    // update collection data
                    dbContext.RemoveRange(permit.Documents);
                    dbContext.RemoveRange(permit.Coordinates);
                    dbContext.RemoveRange(permit.Auditors);
                    dbContext.RemoveRange(permit.Vessels);

                    permit.Documents.AddRange(documents);
                    permit.Coordinates.AddRange(model.Coordinates);
                    permit.Auditors.AddRange(model.Auditors);
                    permit.Vessels.AddRange(model.Vessels);

                    // update scalar data
                    permit.ProjectAddress = model.ProjectAddress;
                    permit.BusinessType = model.BusinessType;

                    // update entity data
                    permit.FkOwnerId = permit.FkCompanyId;
                }
                break;
        }
    }

    // # update
    private async Task<long> UpdateAsync(Salvage permit, Salvage model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            // REMOVE NAVIGATION PROPERTIES
            RemoveNavigationProperties(model);

            PartialUpdate(permit, model, taskDefinitionId: null);

            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();
            return permit.Id;
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    private async Task ValidateEvaluatorApproval(Salvage permit, ApproveTaskDto approveTaskDto)
    {
        if (approveTaskDto.Status != ApprovalStatus.Approve)
        {
            return;
        }

        if (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true))
        {
            throw new BadRequestException("Ada checklist yang belum valid.");
        }

        // validasi form evaluator
        var validator = new UpdateSalvageValidator(SalvageValidatorType.FormEvaluator, validateDocuments: false);

        try
        {
            await validator.ValidateAndThrowAsync(permit);
        }
        catch (Exception)
        {
            throw new BadRequestException("Harap lengkapi Form Evaluator.");
        }

        // validasi masa berlaku
        {
            int permitExpiredMonths = (permit.PermitExpiredMonths ?? 0);
            int permitExpiredWeeks = (permit.PermitExpiredWeeks ?? 0);
            int permitExpiredDays = (permit.PermitExpiredDays ?? 0);
            int total = permitExpiredMonths + permitExpiredWeeks + permitExpiredDays;

            if (total <= 0)
                throw new BadRequestException("Harap lengkapi Waktu Berlaku Izin.");
        }

    }

    private async Task<PaginatedResult<Salvage>> GetAllByTaskAsync(List<string> evaluatorUserIds = null)
    {
        Queries["state"] = TaskState.Created;
        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        var processInstanceKeys = tasks.Select(e => long.Parse(e.ProcessInstanceKey)).ToList();

        var query = (IQueryable<Salvage>)dbContext.Set<Salvage>();
        query = await ApplyQueryAsync(query);
        query = query.Where(e => e.ProcessInstanceKey.HasValue && processInstanceKeys.Contains(e.ProcessInstanceKey.Value));

        if (evaluatorUserIds != null)
            query = query.Where(e => e.Evaluators.Any(ev => evaluatorUserIds.Contains(ev.FkEvaluatorId)));

        query = ApplyPageAndSort(query);

        var entities = await query.ToListAsync();
        var taskIdDict = tasks.ToDictionary(e => long.Parse(e.ProcessInstanceKey), e => e.Id);
        foreach (var entity in entities)
        {
            taskIdDict.TryGetValue(entity.ProcessInstanceKey.Value, out var taskId);
            entity.TaskId = taskId;
        }

        return new PaginatedResult<Salvage> { Entities = entities, Count = tasks.Count };
    }

    private async Task<SalvageDocument> GenerateInvoiceDocumentAsync(Salvage permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportInvoiceDto
        {
            PermitNumber = permit.Number,
            LayananType = LayananType.Salvage,
            Company = permit.Owner,
            Payment = permit.Payment,
            Billing = billing
        };

        using var documentStream = await documentService.GenerateSalvageInvoiceAsync(request, 11);
        var fileName = "salvage-invoice-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new SalvageDocument
        {
            Type = SalvageDocumentType.Invoice,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task<SalvageDocument> GenerateReceiptDocumentAsync(Salvage permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportReceiptDto
        {
            Number = permit.Number,
            LayananType = LayananType.Salvage,
            Company = permit.Owner,
            Payment = permit.Payment,
            Billing = billing
        };

        using var documentStream = await documentService.GenerateSalvageReceiptAsync(request, 11);
        var fileName = "salvage-receipt-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new SalvageDocument
        {
            Type = SalvageDocumentType.Receipt,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    // # generate, # izin
    private async Task<(SalvageDocument, SalvageEsignLog)> GenerateDocumentAsync(Salvage permit, Employee signer, string passphrase)
    {
        var request = mapper.Map<SalvageGeneratePermitRequestDto>(permit);
        request.Signer = mapper.Map<ReportEmployeeDto>(signer);

        var overrideSigners = await dbContext.Set<Signer>()
            .Where(e => e.Nik == signer.Nik)
            .AsNoTracking()
            .ToListAsync();

        if (overrideSigners.Any())
        {
            var signerRole = SehatiRole.SalvageDirektur;
            request.Signer.Name = overrideSigners.First().Name;
            request.Signer.IsPlt = overrideSigners.Any(e => e.IsPlt && e.Role == signerRole);
            request.Signer.IsPlh = overrideSigners.Any(e => e.IsPlh && e.Role == signerRole);
        }

        using (var documentStream = await documentService.GenerateSalvagePermitAsync(request, 11))
        {
            var fileName = "salvage-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
            var signResponse = await documentService.SignAsync(documentStream, new SignDocumentRequestDto
            {
                Path = fileName,
                Nik = signer.Nik,
                Passphrase = passphrase
            });

            var esignLog = new SalvageEsignLog
            {
                LogDate = DateTime.UtcNow,
                Signer = signer.Nik,
                Succeed = string.IsNullOrEmpty(signResponse.Error),
                Message = string.IsNullOrEmpty(signResponse.Error) ? signResponse.Message : signResponse.Error,
                FkEntityId = permit.Id
            };

            if (!string.IsNullOrWhiteSpace(signResponse.Error))
                throw new EsignException<SalvageEsignLog>(esignLog);

            var content = Convert.FromBase64String(signResponse.Base64File);
            using (var ms = new MemoryStream(content))
            {
                uploadController.uploadPath = privateUploadPath;
                var upload = await uploadController.UploadFileAsync(ms, fileName, ms.Length, UploadType.Document);
                var document = new SalvageDocument
                {
                    Type = SalvageDocumentType.SuratIjin,
                    FkEntityId = permit.Id,
                    FkUploadId = upload.Id,
                };

                return (document, esignLog);
            }
        }
    }

    private async Task FinalizePermitAsync(Salvage permit)
    {
        var trans = layananService.GetTransactionModel(permit, SalvageStatus.Finished);
        permit.LastStatus = SalvageStatus.Finished;

        // MOVE SURAT IJIN FROM PRIVATE TO PUBLIC
        var document = permit.Documents.Where(e => e.Type == SalvageDocumentType.SuratIjin).First();
        var sourcePath = Path.GetDirectoryName(Path.Combine(privateUploadPath, document.Upload.Url));
        var destinationPath = Path.GetDirectoryName(Path.Combine(publicUploadPath, document.Upload.Url));
        await storageService.MoveDirectoryAsync(sourcePath, destinationPath);

        dbContext.Add(trans);
        dbContext.Update(permit);
    }

    private async Task RejectAsync(Salvage model)
    {

        var fullName = userResolverService.GetFullName();
        var nip = userResolverService.GetNip();

        await CancelAllBillingJobAsync(model);

        var permit = await dbContext.Set<Salvage>()
            .Where(e => e.Id== model.Id)
            .FirstOrDefaultAsync();

        if (permit != null)
        {
            permit.LastStatus = SalvageStatus.Rejected;
            dbContext.Update(permit);

            // REMOVE TTE DOCUMENTS
            var permitDocument = await dbContext.Set<SalvageDocument>()
                .Include(e => e.Upload)
                .Where(e => e.FkEntityId == model.Id)
                .Where(e => e.Type == SalvageDocumentType.SuratIjin)
                .FirstOrDefaultAsync();
            if (permitDocument != null)
            {
                var upload = permitDocument.Upload;
                dbContext.Remove(upload);
                dbContext.Remove(permitDocument);

                try
                {
                    uploadController.uploadPath = privateUploadPath;
                    await uploadController.RemoveFileAsync(upload);
                }
                catch (Exception ex)
                {
                    _ = ex;
                }
            }

            await dbContext.SaveChangesAsync();
        }

        _ = await layananOssService.SendLicenseStatusAsync(model, model.FkCompanyId, nip, fullName, OssLicenseStatus.Ditolak);

        var company = await dbContext.Set<Company>()
            .Where(e => e.Id == model.FkOwnerId)
            .Select(e => new Company { Email = e.Email, PhoneNumber = e.PhoneNumber })
            .AsNoTracking()
            .FirstAsync();

        await mediator.Publish(new LayananRejectedEvent { Number = model.Number, LayananType = layananType, Company = company });
    
}

    private async Task ReviseAsync(Salvage model)
    {
        var fullName = userResolverService.GetFullName();
        var nip = userResolverService.GetNip();

        await CancelAllBillingJobAsync(model);
        model.ProcessInstanceKey = null;
        model.ProcessInstanceVersion = null;

        _ = await layananOssService.SendLicenseStatusAsync(model, model.FkCompanyId, nip, fullName, OssLicenseStatus.KonfirmasiPersyaratan);

        var company = await dbContext.Set<Company>()
            .Where(e => e.Id == model.FkOwnerId)
            .Select(e => new Company { Email = e.Email, PhoneNumber = e.PhoneNumber })
            .AsNoTracking()
            .FirstAsync();

        await mediator.Publish(new LayananRevisedEvent { Number = model.Number, LayananType = layananType, Company = company });
    }

    private async Task CancelAllBillingJobAsync(Salvage permit)
    {
        var toBeJobCancelledBillings = await dbContext.Set<SalvageBilling>()
            .Include(e => e.Billing)
            .Where(e => e.FkEntityId == permit.Id)
            .Select(e => e.Billing)
            .ToListAsync();

        toBeJobCancelledBillings.ForEach(e =>
        {
            e.JobCancellationDate = DateTime.UtcNow;
        });

        dbContext.UpdateRange(toBeJobCancelledBillings);
    }

    private async Task<Salvage> GetForValidationByIdAsync(long id)
    {
        return await dbContext.Set<Salvage>()
            .Include(e => e.Evaluators)
            .Where(e => e.Id == id)
            .Select(e => new Salvage
            {
                Id = e.Id,
                LastStatus = e.LastStatus,
                FkOwnerId = e.FkOwnerId,
                Evaluators = e.Evaluators.Select(ev => new SalvageEvaluator
                {
                    FkEvaluatorId = ev.FkEvaluatorId,
                }).ToList()
            })
            .AsNoTracking()
            .FirstAsync();
    }

    private async Task<bool> IsInstanceOnTasksAsync(string processInstanceKey, List<string> taskDefinitionIds)
    {
        Queries["processInstanceKey"] = processInstanceKey;
        Queries["state"] = TaskState.Created;

        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        string taskDefinitionId = tasks?.FirstOrDefault()?.TaskDefinitionId;

        return taskDefinitionIds.Count(t => t == taskDefinitionId) > 0;
    }

    private async Task<bool> IsInstanceOnTaskAsync(string processInstanceKey, string taskDefinitionId)
    {
        Queries["processInstanceKey"] = processInstanceKey;
        Queries["taskDefinitionId"] = taskDefinitionId;
        Queries["state"] = TaskState.Created;

        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);

        return (tasks.Count > 0);
    }

    private void RemoveNavigationProperties(Salvage model)
    {
        model.Company = null;
        model.Owner = null;
        model.Region = null;

        // documents
        foreach (var document in model.Documents)
        {
            document.Id = 0;
            document.Date = DateHelper.GetUtcToday(document.Date);
            document.ExpiredDate = DateHelper.GetUtcToday(document.ExpiredDate);
            document.Entity = null;
            document.FkEntityId = 0;
            document.Upload = null;
        }

        // Coordinates
        foreach (var item in model.Coordinates)
        {
            item.Id = 0;
            item.Entity = null;
            item.FkEntityId = 0;
        }

        // auditors
        foreach (var item in model.Auditors)
        {
            item.Id = 0;
            item.Entity = null;
            item.FkEntityId = 0;
            item.Auditor = null;
        }

        // vessels
        foreach (var item in model.Vessels)
        {
            item.Id = 0;
            item.Entity = null;
            item.FkEntityId = 0;
        }
    }


    protected override Task<IQueryable<Salvage>> ApplyQueryAsync(IQueryable<Salvage> query)
    {
        var nib = userResolverService.GetNib();

        var queryType = GetQueryString<string>("queryType");
        if (queryType == "full")
            query = ApplyCompleteQuery(query);
        else if (queryType == "view")
            query = ApplyViewQuery(query);
        else if (queryType == "edit")
            query = ApplyEditQuery(query);
        else if (queryType == "list")
            query = ApplyListQuery(query);
        else if (queryType == "task")
            query = ApplyTaskListQuery(query);

        var keywords = GetQueryString<string>("keywords");
        if (!string.IsNullOrWhiteSpace(keywords))
            query = query.Where(e => EF.Functions.ILike(e.Number, "%" + keywords + "%")
                || EF.Functions.ILike(e.Company.Name, "%" + keywords + "%")
                );

        query = ApplyRoleFilter(query);

        query = query.AsNoTracking();

        return base.ApplyQueryAsync(query);
    }

    // # detail, # full
    protected IQueryable<Salvage> ApplyCompleteQuery(IQueryable<Salvage> query)
    {
        query = query
            .Include(e => e.Auditors).ThenInclude(e => e.Auditor)
            .Include(e => e.Vessels)
            .Include(e => e.Coordinates)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<Salvage> ApplyViewQuery(IQueryable<Salvage> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<Salvage> ApplyEditQuery(IQueryable<Salvage> query)
    {
        query = query
            .Include(e => e.Documents)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<Salvage> ApplyListQuery(IQueryable<Salvage> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<Salvage> ApplyTaskListQuery(IQueryable<Salvage> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    // # report
    protected IQueryable<Salvage> ApplyReportQuery(IQueryable<Salvage> query)
    {
        query = query
            .Include(e => e.Auditors).ThenInclude(e => e.Auditor)
            .Include(e => e.Vessels)
            .Include(e => e.Coordinates)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Evaluators)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<Salvage> ApplyRoleFilter(IQueryable<Salvage> query)
    {
        var nib = userResolverService.GetNib();
        var userId = userResolverService.GetNameIdentifier();
        var isAdmin = userResolverService.IsAdministrator();
        var isEvaluator = userResolverService.IsSalvageEvaluator();

        if (!string.IsNullOrWhiteSpace(nib))
            query = query.Where(e => e.FkOwnerId == nib);
        else if (!isAdmin)
            query = query.Where(e => e.LastStatus != null);

        if (isEvaluator)
            query = query.Where(e => e.Evaluators.Any(ev => ev.FkEvaluatorId == userId));

        return query;
    }

}

