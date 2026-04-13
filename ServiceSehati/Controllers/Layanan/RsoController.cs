using AutoMapper;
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
using Model.Layanan.RSO;
using Model.Layanan.RSO.Dto;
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
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using Zeebe.Client.Api.Responses;

namespace ServiceSehati.Controllers;

[Produces("application/json")]
[Route("api/v1/rso")]
[Authorize(Policy = "Bearer")]
public class RsoController : CrudControllerAsync<Rso, long>
{
    private const string publicUploadPath = "Assets/Rso/Public";
    private const string privateUploadPath = "Assets/Rso/Private";

    private readonly ILogger<RsoController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly IConfiguration configuration;
    private readonly UserResolverService userResolverService;
    private readonly IDocumentService documentService;
    private readonly IMapper mapper;
    private readonly IMediator mediator;
    private readonly IJobService jobService;
    private readonly IStorageService storageService;
    private readonly SehatiUploadController uploadController;
    private readonly LayananType layananType = LayananType.Rso;
    private readonly ILayananService<Rso, RsoStatus, RsoTransaction, RsoNote> layananService;
    private readonly ILayananEvaluatorService<Rso, RsoEvaluator, RsoChecklist> layananEvaluatorService;

    private readonly ILayananPaymentService<Rso, RsoBilling> layananPaymentService;

    public RsoController(SehatiDbContext dbContext,
        IAuthorizationService authorizationService,
        IConfiguration configuration,
        UserResolverService userResolverService,
        IDocumentService documentService,
        IMapper mapper,
        IMediator mediator,
        IJobService jobService,
        IStorageService storageService,
        SehatiUploadController uploadController,
        LayananOssServiceFactory layananOssServiceFactory,
        LayananServiceFactory layananServiceFactory,
        LayananEvaluatorServiceFactory layananEvaluatorServiceFactory,
        LayananPaymentServiceFactory layananPaymentServiceFactory
    ) : base(dbContext)
    {
        this.authorizationService = authorizationService;
        this.configuration = configuration;
        this.userResolverService = userResolverService;
        this.documentService = documentService;
        this.mapper = mapper;
        this.mediator = mediator;
        this.jobService = jobService;
        this.storageService = storageService;
        this.uploadController = uploadController;
        this.uploadController.uploadPath = publicUploadPath;

        layananService = layananServiceFactory.Create<
            Rso,
            RsoStatus,
            RsoTransaction,
            RsoNote
            >(layananType);
        layananEvaluatorService = layananEvaluatorServiceFactory.Create<Rso, RsoEvaluator, RsoChecklist>(layananType);
        layananPaymentService = layananPaymentServiceFactory.Create<Rso, RsoBilling>(layananType);
    }

    [Authorize(Policy = SehatiPrivilege.ReadRso)]
    public override Task<IList<Rso>> GetAllAsync()
    {
        return base.GetAllAsync();
    }

    [Authorize(Policy = SehatiPrivilege.ReadRso)]
    public override Task<Rso> GetAsync(long id)
    {
        return base.GetAsync(id);
    }

    [Authorize(Policy = SehatiPrivilege.ReadRso)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    public override async Task<long> PostAsync([FromBody] Rso model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var permitId = await CreateAsync(model);
        return permitId;
    }

    private async Task<long> CreateAsync(Rso model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var permit = new Rso();
            permit.Category = model.Category;
            permit.FkCompanyId = model.FkCompanyId;
            permit.FkOwnerId = model.FkOwnerId;
            permit.FkKbliId = model.FkKbliId;
            permit.LegalEntityValidation = model.LegalEntityValidation;
            permit.LegalEntityApprovalName = model.LegalEntityApprovalName;
            permit.LegalEntityApprovalDate = model.LegalEntityApprovalDate;
            permit.PersonInCharge = model.PersonInCharge;
            permit.CompanyLeaderName = model.CompanyLeaderName;
            permit.LastStatus = null; // save as draft

            foreach (var expert in model.Experts)
            {
                expert.Id = 0;
                expert.Entity = null;
                expert.FkEntityId = permit.Id;
                expert.Documents = expert.Documents.Select(e =>
                {
                    e.Id = 0;
                    e.Entity = null;
                    e.FkEntityId = permit.Id;
                    e.Upload = null;
                    return e;
                }).ToList();
            }

            foreach (var document in model.Documents)
            {
                document.Id = 0;
                document.Date = DateHelper.GetUtcToday(document.Date);
                document.ExpiredDate = DateHelper.GetUtcToday(document.ExpiredDate);
                document.Entity = null;
                document.FkEntityId = permit.Id;
                document.Upload = null;
            }
            permit.Experts.AddRange(model.Experts);
            permit.Documents.AddRange(model.Documents);

            dbContext.Add(permit);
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

    public override async Task<long> PutAsync([FromBody] Rso model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var permit = await dbContext.Set<Rso>()
            .Include(e => e.Documents)
            .Include(e => e.Experts)
            .Where(e => e.Id == model.Id)
            .FirstAsync();

        if (permit.LastStatus == RsoStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == RsoStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");
        if (permit.LastStatus != null && permit.LastStatus != RsoStatus.Revised && permit.LastStatus != RsoStatus.PresentationUpload)
            throw new BadRequestException("Permohonan ini sudah diajukan.");

        var permitId = await UpdateAsync(permit, model);
        return permitId;
    }

    private async Task<long> UpdateAsync(Rso permit, Rso model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            permit.Category = model.Category;
            permit.FkCompanyId = model.FkCompanyId;
            permit.FkOwnerId = model.FkOwnerId;
            permit.FkKbliId = model.FkKbliId;
            permit.LegalEntityValidation = model.LegalEntityValidation;
            permit.LegalEntityApprovalName = model.LegalEntityApprovalName;
            permit.LegalEntityApprovalDate = model.LegalEntityApprovalDate;
            permit.PersonInCharge = model.PersonInCharge;
            permit.CompanyLeaderName = model.CompanyLeaderName;
            permit.UpdatedAt = DateTime.UtcNow;

            // REMOVE DOCUMENTS AND ADD
            dbContext.RemoveRange(permit.Documents);
            foreach (var document in model.Documents)
            {
                document.Id = 0;
                document.Date = DateHelper.GetUtcToday(document.Date);
                document.ExpiredDate = DateHelper.GetUtcToday(document.ExpiredDate);
                document.Entity = null;
                document.FkEntityId = permit.Id;
                document.Upload = null;
            }

            permit.Documents.AddRange(model.Documents);

            // REMOVE EXPERT AND ADD
            dbContext.RemoveRange(permit.Experts);
            foreach (var expert in model.Experts)
            {
                expert.Id = 0;
                expert.Entity = null;
                expert.FkEntityId = permit.Id;
                expert.Documents = expert.Documents.Select(e =>
               {
                   e.Id = 0;
                   e.Entity = null;
                   e.FkEntityId = permit.Id;
                   e.Upload = null;
                   return e;
               }).ToList();
            }
            permit.Experts.AddRange(model.Experts);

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

    public override async Task<long> DeleteAsync(long id)
    {
        var permit = await dbContext.Set<Rso>()
            .Include(e => e.Documents)
            .FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (permit.LastStatus != null)
            throw new BadRequestException("Hanya dapat menghapus yang berstatus draft.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            dbContext.RemoveRange(permit.Documents);
            dbContext.Remove(permit);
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

    [HttpGet("{id}/note")]
    public async Task<IList<RsoNote>> GetAllNotesAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageRsoRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var nib = userResolverService.GetNib();
        return await layananService.GetAllNotesAsync(id, nib == null ? null : true);
    }

    [HttpPost("{id}/note")]
    public async Task<RsoNote> CreateNoteAsync(long id, [FromBody] RsoNote model)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageRsoInternalRequirement());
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

    [HttpGet("{id}/preview")]
    public async Task<FileStreamResult> PreviewAsync(long id)
    {
        var permitQuery = (IQueryable<Rso>)dbContext.Set<Rso>();
        permitQuery = ApplyReportQuery(permitQuery);
        var permit = await permitQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageRsoInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var request = mapper.Map<RsoGeneratePermitRequestDto>(permit);
        var documentStream = await documentService.GenerateRsoPermitAsync(request, 11);
        return new FileStreamResult(documentStream, "application/pdf");
    }

    [HttpGet("{id}/transaction/last")]
    public async Task<RsoTransaction> GetLastTransactionAsync(long id)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageRsoRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var statuses = GetQueryStrings<int>("st");
        var transaction = await dbContext.Set<RsoTransaction>()
            .Where(e => e.FkEntityId == id && statuses.Contains((int)e.Status))
            .OrderByDescending(e => e.Id)
            .AsNoTracking()
            .FirstOrDefaultAsync();

        return transaction;
    }

    [HttpPost("{id}/assign-evaluator")]
    [Authorize(Policy = SehatiRole.RsoCoordinator)]
    public async Task<IActionResult> AssignEvaluatorAsync(long id, [FromBody] AssignEvaluatorDto model)
    {
        if (model.EmployeeUserIds.Count == 0)
            throw new BadRequestException("Harap lengkapi evaluator.");

        await layananEvaluatorService.AssignEvaluatorAsync(id, model);
        var processInstanceKey = await dbContext.Set<Rso>().Where(e => e.Id == id).Select(e => e.ProcessInstanceKey).FirstAsync();
        await layananService.UpdateVariablesAsync(processInstanceKey.Value, JsonConvert.SerializeObject(new { evaluator_user_ids = model.EmployeeUserIds }));
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("upload/file")]
    [HttpPut("upload/file")]
    [Authorize(Policy = SehatiPrivilege.ReadRso)]
    public async Task<Upload> UploadFileAsync([FromForm] UploadFileDto model)
    {
        var upload = await uploadController.UploadFileAsync(model, "application/pdf");
        return upload;
    }

    [HttpGet("download/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    [Authorize(Policy = SehatiPrivilege.ReadRso)]
    public async Task<FileStreamResult> DownloadAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }

    [HttpGet("download/private/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    [NotGenerated]
    [Authorize(Policy = SehatiPrivilege.ReadRsoInternal)]
    public async Task<FileStreamResult> DownloadPrivateAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        uploadController.uploadPath = privateUploadPath;
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }


    [HttpGet("{id}/submit")]
    public async Task<long> SubmitAsync(long id)
    {
        var permit = await dbContext.Set<Rso>()
            .Include(e => e.Owner)
            .Where(e => e.Id == id)
            .FirstOrDefaultAsync();

        if (permit == null)
            throw new NotFoundException("Data tidak ditemukan");

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (permit.ProcessInstanceKey != null)
            throw new BadRequestException("Permohonan ini sudah diajukan.");
        if (permit.LastStatus == RsoStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        IProcessInstanceResponse response = null;

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            string kodeSatker = SehatiCommon.DirektoratKesatuanPenjagaanLautDanPantaiSatkerCode;
            bool isPermit = false;

            permit.Number = string.IsNullOrWhiteSpace(permit.Number)
                ? await layananService.GetNumberAsync(LayananType.Rso, kodeSatker, isPermit)
                : permit.Number;

            var variables = new Dictionary<string, object>
            {
                { "id", id },
                { "type", LayananType.Rso },
                { "number", permit.Number },
                { "nib", permit.FkCompanyId },
            };

            response = await layananService.StartWorkflowInstance(SehatiBpmn.Rso, JsonConvert.SerializeObject(variables));

            permit.PermitNumber = null;
            permit.SubmissionDate = DateTime.UtcNow;
            permit.ProcessInstanceKey = response.ProcessInstanceKey;
            permit.ProcessInstanceVersion = response.Version;
            permit.LastStatus = RsoStatus.Submitted;

            // ASSIGN EVALUATOR
            var evaluator = await dbContext.Set<RsoEvaluator>()
                .Include(e => e.Evaluator).ThenInclude(e => e.Employee)
                .Where(e => e.FkEntityId == id)
                .FirstOrDefaultAsync();

            SehatiUser evaluatorUser = evaluator?.Evaluator;
            if (evaluator == null)
            {
                evaluatorUser = await layananEvaluatorService.GetLeastTaskedEvaluatorAsync(SehatiRole.RsoEvaluator, 14);
                if (evaluatorUser == null)
                    throw new BadRequestException("Tidak ada evaluator aktif.");
                evaluator = new RsoEvaluator { FkEntityId = permit.Id, FkEvaluatorId = evaluatorUser.Id };
                await layananService.UpdateVariablesAsync(permit.ProcessInstanceKey.Value, JsonConvert.SerializeObject(new { evaluator_user_ids = new List<string> { evaluatorUser.Id } }));
                dbContext.Add(evaluator);
            }

            var trans = layananService.GetTransactionModel(permit, RsoStatus.Submitted);

            dbContext.Add(trans);
            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            await mediator.Publish(new LayananSubmittedEvent { Number = permit.Number, LayananType = layananType, Company = permit.Owner });
            await mediator.Publish(new RsoTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)RsoStatus.AuditDateAssigned });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, LayananType = layananType, ApplicantId = permit.FkOwnerId, Status = ((int)RsoStatus.Submitted).ToString() });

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

    [HttpGet("{id}/checklist")]
    [Authorize(Policy = SehatiPrivilege.ReadRso)]
    public async Task<List<RsoChecklist>> GetAllChecklistsAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageRsoRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        return await layananEvaluatorService.GetAllChecklistsAsync(id);
    }

    [HttpPost("{id}/checklist")]
    [Authorize(Policy = SehatiPrivilege.ReadRso)]
    public async Task<IActionResult> UpdateChecklistsAsync(long id, [FromBody] List<RsoChecklist> checklists)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageRsoInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await layananEvaluatorService.UpdateChecklistsAsync(id, layananType, checklists);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpGet("task/assign-audit-date")]
    [Authorize(Policy = SehatiRole.RsoEvaluator)]
    public async Task<PaginatedResult<Rso>> GetAllAssignAuditDateTasksAsync()
    {
        var isAdmin = userResolverService.IsAdministrator();
        var userId = userResolverService.GetNameIdentifier();
        List<string> evaluatorUserIds = isAdmin ? null : [userId];

        Queries["taskDefinitionId"] = RsoTask.AssignAuditDate;
        var result = await GetAllByTaskAsync(evaluatorUserIds);
        return result;
    }

    [HttpGet("task/presentation-upload")]
    [Authorize(Policy = SehatiRole.Company)]
    public async Task<PaginatedResult<Rso>> GetAllPresentationUploadTasksAsync()
    {
        Queries["taskDefinitionId"] = RsoTask.PresentationUpload;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/evaluator/approval")]
    [Authorize(Policy = SehatiRole.RsoEvaluator)]
    public async Task<PaginatedResult<Rso>> GetAllEvaluatorApprovalTasksAsync()
    {
        var isAdmin = userResolverService.IsAdministrator();
        var userId = userResolverService.GetNameIdentifier();
        List<string> evaluatorUserIds = isAdmin ? null : [userId];

        Queries["taskDefinitionId"] = RsoTask.EvaluatorApproval;
        var result = await GetAllByTaskAsync(evaluatorUserIds);
        return result;
    }

    [HttpGet("task/coordinator/approval")]
    [Authorize(Policy = SehatiRole.RsoCoordinator)]
    public async Task<PaginatedResult<Rso>> GetAllCoordinatorApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = RsoTask.CoordinatorApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kasubdit/approval")]
    [Authorize(Policy = SehatiRole.RsoKasubdit)]
    public async Task<PaginatedResult<Rso>> GetAllKasubditApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = RsoTask.KasubditApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/direktur/approval")]
    [Authorize(Policy = SehatiRole.RsoDirektur)]
    public async Task<PaginatedResult<Rso>> GetAllDirekturApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = RsoTask.DirekturApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kabag-hukum/approval")]
    [Authorize(Policy = SehatiRole.KabagHukumHubla)]
    public async Task<PaginatedResult<Rso>> GetAllKabagHukumApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = RsoTask.KabagHukumApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/sesdit/approval")]
    [Authorize(Policy = SehatiRole.SesditHubla)]
    public async Task<PaginatedResult<Rso>> GetAllSesditApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = RsoTask.SesditApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/dirjen/approval")]
    [Authorize(Policy = SehatiRole.DirjenHubla)]
    public async Task<PaginatedResult<Rso>> GetAllDirjenApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = RsoTask.DirjenApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    private async Task<PaginatedResult<Rso>> GetAllByTaskAsync(List<string> evaluatorUserIds = null)
    {
        Queries["state"] = TaskState.Created;
        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        var processInstanceKeys = tasks.Select(e => long.Parse(e.ProcessInstanceKey)).ToList();

        var query = (IQueryable<Rso>)dbContext.Set<Rso>();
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

        return new PaginatedResult<Rso> { Entities = entities, Count = tasks.Count };
    }

    [HttpPost("{id}/assign-audit-date")]
    [Authorize(Policy = SehatiRole.RsoEvaluator)]
    public async Task<IActionResult> AssignAuditDateAsync(long id, [FromBody] RsoAssignAuditDateDto model)
    {
        if (model.Document == null)
            throw new BadRequestException("Harap lengkapi dokumen undangan presentasi company profile.");

        var permit = await dbContext.Set<Rso>()
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageRsoInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        // REMOVE DOCUMENTS AND ADD
        var oldDocuments = permit.Documents.FirstOrDefault(e => e.Type == RsoDocumentType.UndanganDokumenPresentasiCompanyProfile);
        if (oldDocuments != null)
            dbContext.Remove(oldDocuments);

        var document = model.Document;
        document.Id = 0;
        document.Date = DateHelper.GetUtcToday(document.Date);
        document.ExpiredDate = DateHelper.GetUtcToday(document.ExpiredDate);
        document.Entity = null;
        document.FkEntityId = permit.Id;
        document.Upload = null;
        permit.Documents.Add(document);

        permit.AuditDate = DateHelper.GetUtcToday(model.Date);
        permit.AuditType = model.AuditType;
        permit.Location = model.Location;
        dbContext.Update(permit);
        await dbContext.SaveChangesAsync();

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/upload-presentation-report")]
    [Authorize(Policy = SehatiRole.Company)]
    public async Task<IActionResult> UploadPresentationReportAsync(long id, [FromBody] RsoUploadPresentationReportDto model)
    {
        if (model.Document == null)
            throw new BadRequestException("Harap lengkapi dokumen berita acara presentasi company profile.");

        var permit = await dbContext.Set<Rso>()
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageRsoRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        // REMOVE DOCUMENTS AND ADD
        var oldDocuments = permit.Documents.FirstOrDefault(e => e.Type == RsoDocumentType.BeritaAcaraHasilPresentasiCompanyProfile);
        if (oldDocuments != null)
            dbContext.Remove(oldDocuments);

        var document = model.Document;
        document.Id = 0;
        document.Date = DateHelper.GetUtcToday(document.Date);
        document.ExpiredDate = DateHelper.GetUtcToday(document.ExpiredDate);
        document.Entity = null;
        document.FkEntityId = permit.Id;
        document.Upload = null;
        permit.Documents.Add(document);

        dbContext.Update(permit);
        await dbContext.SaveChangesAsync();

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/approve-audit-date")]
    [Authorize(Policy = SehatiRole.RsoEvaluator)]
    public async Task<IActionResult> ApproveAuditDateAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<Rso>()
            .Include(e => e.Owner)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageRsoInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve)
        {
            if (permit.AuditDate == null)
                throw new BadRequestException("Harap isi tanggal presentasi.");
            if (!permit.Documents.Where(e => e.Type == RsoDocumentType.UndanganDokumenPresentasiCompanyProfile).Any())
                throw new BadRequestException("Harap isi dokumen undangan presentasi company profile.");
            if (permit.AuditType == null)
                throw new BadRequestException("Harap isi metode pelaksanaan presentasi.");
            if (permit.Location == null)
                throw new BadRequestException("Harap isi lokasi pelaksanaan presentasi.");
        }

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = RsoStatus.AuditDateAssigned;
            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, ReviseAsync, RejectAsync);
            await transaction.CommitAsync();

            await mediator.Publish(new RsoTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)RsoStatus.PresentationUpload, Company = permit.Owner });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/approve-presentation-upload")]
    [Authorize(Policy = SehatiRole.Company)]
    public async Task<IActionResult> ApprovePresentationUploadAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<Rso>()
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageRsoRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve)
        {
            if (!permit.Documents.Where(e => e.Type == RsoDocumentType.BeritaAcaraHasilPresentasiCompanyProfile).Any())
                throw new BadRequestException("Harap isi berita acara presentasi company profile.");
        }

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = RsoStatus.PresentationUpload;
            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, null, RejectAsync);
            await transaction.CommitAsync();

            await mediator.Publish(new RsoTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)RsoStatus.ApprovedByEvaluator, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve evaluator
    [HttpPost("{id}/evaluator/approve")]
    [Authorize(Policy = SehatiRole.RsoEvaluator)]
    public async Task<IActionResult> ApproveEvaluatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<Rso>()
            .Include(e => e.Checklists)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageRsoInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve)
        {
            if (!permit.Documents.Where(e => e.Type == RsoDocumentType.BeritaAcaraHasilPresentasiCompanyProfile).Any())
                throw new BadRequestException("Dokumen Berita Acara Hasil Presentasi Company Profile belum terunggah.");
        }

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = RsoStatus.ApprovedByEvaluator;
            var returnStatus = RsoStatus.ReturnedByEvaluator;

            var isRevision = await dbContext.Set<RsoTransaction>()
               .Where(e => e.Status == RsoStatus.ReturnedByDirjen || e.Status == RsoStatus.ReturnedByKabagHukum || e.Status == RsoStatus.ReturnedBySesdit)
               .Where(e => e.FkEntityId == id)
               .AnyAsync();

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "is_revision", Value = JsonConvert.SerializeObject(isRevision) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, ReviseAsync, RejectAsync, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new RsoTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)RsoStatus.ApprovedByCoordinator, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve koordinator
    [HttpPost("{id}/coordinator/approve")]
    [Authorize(Policy = SehatiRole.RsoCoordinator)]
    public async Task<IActionResult> ApproveCoordinatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<Rso>()
            .Include(e => e.Checklists)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageRsoInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = RsoStatus.ApprovedByCoordinator;
            var returnStatus = RsoStatus.ReturnedByCoordinator;

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "is_approved_coordinator", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new RsoTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)RsoStatus.ApprovedByKasubdit, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve koordinator
    [HttpPost("{id}/kasubdit/approve")]
    [Authorize(Policy = SehatiRole.RsoKasubdit)]
    public async Task<IActionResult> ApproveKasubditAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<Rso>()
            .Include(e => e.Checklists)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageRsoInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = RsoStatus.ApprovedByKasubdit;
            var returnStatus = RsoStatus.ReturnedByKasubdit;

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "is_approved_kasubdit", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new RsoTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)RsoStatus.ApprovedByDirektur, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve direktur
    [HttpPost("{id}/direktur/approve")]
    [Authorize(Policy = SehatiRole.RsoDirektur)]
    public async Task<IActionResult> ApproveDirekturAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<Rso>()
            .Include(e => e.Checklists)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageRsoInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = RsoStatus.ApprovedByDirektur;
            var returnStatus = RsoStatus.ReturnedByDirektur;

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "is_approved_direktur", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new RsoTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)RsoStatus.ApprovedByKabagHukum, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve kabag hukum
    [HttpPost("{id}/kabag-hukum/approve")]
    [Authorize(Policy = SehatiRole.KabagHukumHubla)]
    public async Task<IActionResult> ApproveKabagHukumAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<Rso>()
            .Include(e => e.Checklists)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageRsoInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = RsoStatus.ApprovedByKabagHukum;
            var returnStatus = RsoStatus.ReturnedByKabagHukum;

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "is_approved_kabag_hukum", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new RsoTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)RsoStatus.ApprovedBySesdit, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve sesdit hukum
    [HttpPost("{id}/sesdit/approve")]
    [Authorize(Policy = SehatiRole.SesditHubla)]
    public async Task<IActionResult> ApproveSesditAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<Rso>()
            .Include(e => e.Checklists)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageRsoInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = RsoStatus.ApprovedBySesdit;
            var returnStatus = RsoStatus.ReturnedBySesdit;

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "is_approved_sesdit", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new RsoTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)RsoStatus.ApprovedByDirjen, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve dirjen
    [HttpPost("{id}/approve")]
    [Authorize(Policy = SehatiRole.DirjenHubla)]
    public async Task<IActionResult> ApproveAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permitQuery = (IQueryable<Rso>)dbContext.Set<Rso>();
        permitQuery = ApplyReportQuery(permitQuery);
        permitQuery = permitQuery.Include(e => e.Checklists);
        permitQuery = permitQuery.Where(e => e.Id == id);

        var permit = await permitQuery.FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        var signer = await dbContext.Set<Employee>().FirstAsync(e => e.Nik == userResolverService.GetNik());

        if (model.Status == ApprovalStatus.Approve && string.IsNullOrWhiteSpace(permit.PermitNumber))
        {
            string kodeSatker = SehatiCommon.DirektoratKesatuanPenjagaanLautDanPantaiSatkerCode;
            permit.PermitDate = DateHelper.GetUtcToday(DateTime.Now);
            string permitNumber = await layananService.GetNumberAsync(LayananType.Rso, kodeSatker, true);
            permit.PermitNumber = permitNumber;

            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
        }

        var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var processInstanceKey = permit.ProcessInstanceKey.Value;
            var processInstanceVersion = permit.ProcessInstanceVersion.Value;
            var defaultStatus = RsoStatus.ApprovedByDirjen;
            var returnStatus = RsoStatus.ReturnedByDirjen;

            var status = await layananService.HandleApprovalAsync(permit, model.Status, defaultStatus, returnStatus);
            permit.LastStatus = status;
            var trans = layananService.GetTransactionModel(permit.Id, processInstanceKey, processInstanceVersion, status);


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

                var approvedByDirjenTrans = layananService.GetTransactionModel(permit, RsoStatus.ApprovedByDirjen);
                dbContext.Add(approvedByDirjenTrans);
            }

            dbContext.Add(trans);
            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();

            List<VariableInputDto> variables = [
                new() { Name = "is_approved_dirjen", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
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

            await mediator.Publish(new RsoTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)RsoStatus.InvoiceGenerated, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (EsignException<RsoEsignLog> ex)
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

    [HttpGet("{id}/billing/generate")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<SimponiBilling> GenerateBillingAsync(long id)
    {
        var jobHealthStatus = await jobService.CheckHealthAsync();
        if (jobHealthStatus != HealthStatus.Healthy)
            throw new InternalServerErrorException("Service job is down.");

        var isManual = GetQueryString<bool?>("isManual");

        var permit = await dbContext.Set<Rso>()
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

                var billing = new RsoBilling
                {
                    FkBillingId = simponiBilling.Id,
                    FkEntityId = permit.Id
                };

                var trans = layananService.GetTransactionModel(permit, RsoStatus.BillingGenerated);
                permit.LastStatus = RsoStatus.BillingGenerated;

                dbContext.Add(trans);
                dbContext.Add(billing);
                dbContext.Update(permit);
                await dbContext.SaveChangesAsync();

                await jobService.CheckBillingStatusWithRetryAsync(new CheckBillingStatusJobDto
                {
                    Id = permit.Id,
                    LayananType = LayananType.Rso,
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

    [HttpPost("{id}/billing/status")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<IActionResult> UpdateBillingStatusAsync(long id, [FromBody] UpdateBillingStatusDto model)
    {
        using (var transaction = await dbContext.Database.BeginTransactionAsync())
        {
            try
            {
                await layananPaymentService.UpdateBillingStatusAsync(model.Response);
                await layananService.SendMessageAsync(RsoTask.PaidMessage, id.ToString(),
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
            await layananService.SendMessageAsync(RsoTask.PaidMessage, id.ToString(),
                JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = true })
            );
        }
        else
        {
            var unpaidAutomaticBillings = await dbContext.Set<RsoBilling>()
                .Include(e => e.Billing)
                .Where(e => e.FkEntityId == id)
                .Where(e => e.Billing.IsManual == false && e.Billing.PaidDate == null && e.Billing.JobCancellationDate == null)
                .AsNoTracking()
                .ToListAsync();

            if (unpaidAutomaticBillings.Count < 2)
                await layananService.SendMessageAsync(RsoTask.PaidMessage, id.ToString(),
                    JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = false })
                );
        }

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpGet("{id}/invoice/generate")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<long> GenerateInvoiceAsync(long id)
    {
        var permit = await dbContext.Set<Rso>()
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
            var trans = layananService.GetTransactionModel(permit, RsoStatus.InvoiceGenerated);
            permit.LastStatus = RsoStatus.InvoiceGenerated;

            dbContext.Add(document);
            dbContext.Add(trans);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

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

    [HttpGet("{id}/receipt/generate")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<long> GenerateReceiptAsync(long id)
    {
        var permit = await dbContext.Set<Rso>()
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
            var trans = layananService.GetTransactionModel(permit, RsoStatus.Finished);
            permit.LastStatus = RsoStatus.Finished;

            dbContext.Add(document);
            dbContext.Add(trans);

            await dbContext.SaveChangesAsync();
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

    // # generate
    private async Task<(RsoDocument, RsoEsignLog)> GenerateDocumentAsync(Rso permit, Employee signer, string passphrase)
    {
        var request = mapper.Map<RsoGeneratePermitRequestDto>(permit);
        request.Signer = mapper.Map<ReportEmployeeDto>(signer);

        var overrideSigners = await dbContext.Set<Signer>()
            .Where(e => e.Nik == signer.Nik)
            .AsNoTracking()
            .ToListAsync();

        if (overrideSigners.Any())
        {
            var signerRole = SehatiRole.DirjenHubla;
            request.Signer.Name = overrideSigners.First().Name;
            request.Signer.IsPlt = overrideSigners.Any(e => e.IsPlt && e.Role == signerRole);
            request.Signer.IsPlh = overrideSigners.Any(e => e.IsPlh && e.Role == signerRole);
        }

        using (var documentStream = await documentService.GenerateRsoPermitAsync(request, 11))
        {
            var fileName = "izin-rso-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
            var signResponse = await documentService.SignAsync(documentStream, new SignDocumentRequestDto
            {
                Path = fileName,
                Nik = signer.Nik,
                Passphrase = passphrase
            });

            var esignLog = new RsoEsignLog
            {
                LogDate = DateTime.UtcNow,
                Signer = signer.Nik,
                Succeed = string.IsNullOrEmpty(signResponse.Error),
                Message = string.IsNullOrEmpty(signResponse.Error) ? signResponse.Message : signResponse.Error,
                FkEntityId = permit.Id
            };

            if (!string.IsNullOrWhiteSpace(signResponse.Error))
                throw new EsignException<RsoEsignLog>(esignLog);

            var content = Convert.FromBase64String(signResponse.Base64File);
            using (var ms = new MemoryStream(content))
            {
                var upload = await uploadController.UploadFileAsync(ms, fileName, ms.Length, UploadType.Document);
                var document = new RsoDocument
                {
                    Type = RsoDocumentType.SuratIjin,
                    FkEntityId = permit.Id,
                    FkUploadId = upload.Id,
                };

                return (document, esignLog);
            }
        }
    }

    private async Task<RsoDocument> GenerateInvoiceDocumentAsync(Rso permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportInvoiceDto
        {
            PermitNumber = permit.Number,
            LayananType = LayananType.Rso,
            Company = permit.Owner,
            Payment = permit.Payment,
            Billing = billing,
        };

        using var documentStream = await documentService.GenerateRsoInvoiceAsync(request, 11);
        var fileName = "rso-invoice-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new RsoDocument
        {
            Type = RsoDocumentType.Invoice,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task<RsoDocument> GenerateReceiptDocumentAsync(Rso permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportReceiptDto
        {
            Number = permit.Number,
            LayananType = LayananType.Rso,
            Company = permit.Owner,
            Payment = permit.Payment,
            Billing = billing,
        };

        using var documentStream = await documentService.GenerateRsoReceiptAsync(request, 11);
        var fileName = "rso-receipt-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new RsoDocument
        {
            Type = RsoDocumentType.Receipt,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task RejectAsync(Rso model)
    {
        // TODO: REMOVE TTE DOCUMENTS

        var company = await dbContext.Set<Company>()
            .Where(e => e.Id == model.FkOwnerId)
            .Select(e => new Company { Email = e.Email, PhoneNumber = e.PhoneNumber })
            .AsNoTracking()
            .FirstAsync();

        await mediator.Publish(new LayananRejectedEvent { Number = model.Number, LayananType = layananType, Company = company });
    }

    private async Task ReviseAsync(Rso model)
    {
        model.ProcessInstanceKey = null;
        model.ProcessInstanceVersion = null;

        var company = await dbContext.Set<Company>()
           .Where(e => e.Id == model.FkOwnerId)
           .Select(e => new Company { Email = e.Email, PhoneNumber = e.PhoneNumber })
           .AsNoTracking()
           .FirstAsync();

        await mediator.Publish(new LayananRevisedEvent { Number = model.Number, LayananType = layananType, Company = company });
    }

    private async Task CancelAllBillingJobAsync(Rso permit)
    {
        var toBeJobCancelledBillings = await dbContext.Set<RsoBilling>()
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

    private async Task<Rso> GetForValidationByIdAsync(long id)
    {
        return await dbContext.Set<Rso>()
            .Include(e => e.Evaluators)
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .Select(e => new Rso
            {
                Id = e.Id,
                LastStatus = e.LastStatus,
                FkOwnerId = e.FkOwnerId,
                Checklists = e.Checklists,
                Evaluators = e.Evaluators.Select(ev => new RsoEvaluator
                {
                    FkEvaluatorId = ev.FkEvaluatorId,
                }).ToList()
            })
            .AsNoTracking()
            .FirstAsync();
    }

    protected override Task<IQueryable<Rso>> ApplyQueryAsync(IQueryable<Rso> query)
    {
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
                || EF.Functions.ILike(e.Company.Name, "%" + keywords + "%"));

        query = ApplyRoleFilter(query);

        query = query.AsNoTracking();

        return base.ApplyQueryAsync(query);
    }

    protected IQueryable<Rso> ApplyRoleFilter(IQueryable<Rso> query)
    {
        var nib = userResolverService.GetNib();
        var userId = userResolverService.GetNameIdentifier();
        var isAdmin = userResolverService.IsAdministrator();
        var isEvaluator = userResolverService.IsRsoEvaluator();

        if (!string.IsNullOrWhiteSpace(nib))
            query = query.Where(e => e.FkOwnerId == nib);
        else if (!isAdmin)
            query = query.Where(e => e.LastStatus != null);

        if (isEvaluator)
            query = query.Where(e => e.Evaluators.Any(ev => ev.FkEvaluatorId == userId));

        return query;
    }

    protected IQueryable<Rso> ApplyCompleteQuery(IQueryable<Rso> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(x => x.Kbli)
            .Include(x => x.Experts).ThenInclude(x => x.Documents).ThenInclude(x => x.Upload)
            .Include(x => x.Checklists);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<Rso> ApplyViewQuery(IQueryable<Rso> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Experts).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Kbli);

        return query;
    }

    protected IQueryable<Rso> ApplyEditQuery(IQueryable<Rso> query)
    {
        query = query
            .Include(e => e.Documents)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<Rso> ApplyListQuery(IQueryable<Rso> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<Rso> ApplyTaskListQuery(IQueryable<Rso> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<Rso> ApplyReportQuery(IQueryable<Rso> query)
    {
        query = query
            .Include(e => e.Evaluators)
            .Include(e => e.Company)
            .Include(e => e.Documents)
            .Include(e => e.Experts).ThenInclude(e => e.Documents);

        query = query.AsSplitQuery();

        return query;
    }
}
