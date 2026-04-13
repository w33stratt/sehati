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
using Model.Layanan.Siukak;
using Model.Layanan.Siukak.Dto;
using Model.Oss.Dto;
using Model.Report;
using Model.Simponi;
using Newtonsoft.Json;
using Newtonsoft.Json.Serialization;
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
[Route("api/v1/siukak")]
[Authorize(Policy = "Bearer")]
public class SiukakController : CrudControllerAsync<Siukak, long>
{
    private const string publicUploadPath = "Assets/Siukak/Public";
    private const string privateUploadPath = "Assets/Siukak/Private";

    private readonly ILogger<SiukakController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly IConfiguration configuration;
    private readonly UserResolverService userResolverService;
    private readonly IMapper mapper;
    private readonly IMediator mediator;

    private readonly IStorageService storageService;
    private readonly IDocumentService documentService;
    private readonly IJobService jobService;
    private readonly IOssService ossService;

    private readonly SehatiUploadController uploadController;

    private readonly LayananType layananType = LayananType.Siukak;
    private readonly ILayananService<Siukak, SiukakStatus, SiukakTransaction, SiukakNote> layananService;
    private readonly ILayananEvaluatorService<Siukak, SiukakEvaluator, SiukakChecklist> layananEvaluatorService;
    private readonly ILayananPaymentService<Siukak, SiukakBilling> layananPaymentService;

    public SiukakController(
        SehatiDbContext dbContext,
        ILogger<SiukakController> logger,
        IAuthorizationService authorizationService,
        IConfiguration configuration,
        UserResolverService userResolverService,
        IMapper mapper,
        IMediator mediator,
        IStorageService storageService,
        IDocumentService documentService,
        IJobService jobService,
        IOssService ossService,
        SehatiUploadController uploadController,
        LayananServiceFactory layananServiceFactory,
        LayananOssServiceFactory layananOssServiceFactory,
        LayananEvaluatorServiceFactory layananEvaluatorServiceFactory,
        LayananPaymentServiceFactory layananPaymentServiceFactory
    ) : base(dbContext)
    {
        this.logger = logger;
        this.authorizationService = authorizationService;
        this.configuration = configuration;
        this.userResolverService = userResolverService;
        this.mapper = mapper;
        this.mediator = mediator;

        this.storageService = storageService;
        this.documentService = documentService;
        this.jobService = jobService;
        this.ossService = ossService;

        this.uploadController = uploadController;
        this.uploadController.uploadPath = publicUploadPath;

        layananService = layananServiceFactory.Create<
            Siukak,
            SiukakStatus,
            SiukakTransaction,
            SiukakNote
            >(layananType);
        layananEvaluatorService = layananEvaluatorServiceFactory.Create<Siukak, SiukakEvaluator, SiukakChecklist>(layananType);
        layananPaymentService = layananPaymentServiceFactory.Create<Siukak, SiukakBilling>(layananType);
    }

    [Authorize(Policy = SehatiPrivilege.ReadSiukak)]
    public override Task<IList<Siukak>> GetAllAsync()
    {
        return base.GetAllAsync();
    }

    [Authorize(Policy = SehatiPrivilege.ReadSiukak)]
    public override Task<Siukak> GetAsync(long id)
    {
        return base.GetAsync(id);
    }

    [Authorize(Policy = SehatiPrivilege.ReadSiukak)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    public override async Task<long> PostAsync([FromBody] Siukak model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var permitId = await CreateAsync(model);
        return permitId;
    }

    public override async Task<long> PutAsync([FromBody] Siukak model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Experts)
            .Include(e => e.Documents)
            .Where(e => e.Id == model.Id)
            .FirstAsync();

        if (permit.LastStatus == SiukakStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == SiukakStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");
        if (permit.LastStatus != null && permit.LastStatus != SiukakStatus.Revised)
            throw new BadRequestException("Permohonan ini sudah diajukan.");

        var permitId = await UpdateAsync(permit, model);
        return permitId;
    }

    public override async Task<long> DeleteAsync(long id)
    {
        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Experts)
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
            dbContext.RemoveRange(permit.Experts);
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
    public async Task<IList<SiukakNote>> GetAllNotesAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSiukakRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var nib = userResolverService.GetNib();
        return await layananService.GetAllNotesAsync(id, nib == null ? null : true);
    }

    [HttpPost("{id}/note")]
    public async Task<SiukakNote> CreateNoteAsync(long id, [FromBody] SiukakNote model)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSiukakInternalRequirement());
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
        var permitQuery = (IQueryable<Siukak>)dbContext.Set<Siukak>();
        permitQuery = ApplyCompleteQuery(permitQuery);
        var permit = await permitQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSiukakInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var request = mapper.Map<SiukakGeneratePermitRequestDto>(permit);
        var documentStream = await documentService.GenerateSiukakPermitAsync(request, 11);
        return new FileStreamResult(documentStream, "application/pdf");
    }

    [HttpGet("{id}/transaction/last")]
    public async Task<SiukakTransaction> GetLastTransactionAsync(long id)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageSiukakRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var statuses = GetQueryStrings<int>("st");
        var transaction = await dbContext.Set<SiukakTransaction>()
            .Where(e => e.FkEntityId == id && statuses.Contains((int)e.Status))
            .OrderByDescending(e => e.Id)
            .AsNoTracking()
            .FirstOrDefaultAsync();

        return transaction;
    }

    [HttpPost("upload/file")]
    [HttpPut("upload/file")]
    [Authorize(Policy = SehatiPrivilege.ReadSiukak)]
    public async Task<Upload> UploadFileAsync([FromForm] UploadFileDto model)
    {
        var upload = await uploadController.UploadFileAsync(model, "application/pdf");
        return upload;
    }

    [HttpGet("download/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    [Authorize(Policy = SehatiPrivilege.ReadSiukak)]
    public async Task<FileStreamResult> DownloadAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }

    [HttpGet("download/private/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    [NotGenerated]
    public async Task<FileStreamResult> DownloadPrivateAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        uploadController.uploadPath = privateUploadPath;
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }

    [HttpGet("{id}/submit")]
    public async Task<long> SubmitAsync(long id)
    {
        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Owner)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (permit.ProcessInstanceKey != null)
            throw new BadRequestException("Permohonan ini sudah diajukan.");
        if (permit.LastStatus == SiukakStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        IProcessInstanceResponse response = null;

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            permit.Number = string.IsNullOrWhiteSpace(permit.Number)
                ? await layananService.GetNumberAsync(LayananType.Siukak, SehatiCommon.DirektoratPerkapalanDanKepelautanSatkerCode, false)
                : permit.Number;

            var variables = new Dictionary<string, object>
            {
                { "id", id },
                { "type", LayananType.Siukak },
                { "number", permit.Number },
                { "nib", permit.FkCompanyId },
            };

            response = await layananService.StartWorkflowInstance(SehatiBpmn.Siukak, JsonConvert.SerializeObject(variables));

            permit.PermitNumber = null;
            permit.SubmissionDate = DateTime.UtcNow;
            permit.ProcessInstanceKey = response.ProcessInstanceKey;
            permit.ProcessInstanceVersion = response.Version;
            permit.LastStatus = SiukakStatus.Submitted;

            // GET OSS DATA
            var ossLegalData = await ossService.InquiryNibLegalAsync(permit.FkCompanyId);
            permit.OssData = JsonConvert.SerializeObject(ossLegalData.Data, new JsonSerializerSettings { ContractResolver = new CamelCasePropertyNamesContractResolver() });

            var trans = layananService.GetTransactionModel(permit, SiukakStatus.Submitted);

            dbContext.Add(trans);
            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            await mediator.Publish(new LayananSubmittedEvent { Number = permit.Number, LayananType = layananType, Company = permit.Owner });
            await mediator.Publish(new SiukakTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SiukakStatus.ApprovedByPtsa });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, LayananType = layananType, ApplicantId = permit.FkOwnerId, Status = ((int)SiukakStatus.Submitted).ToString() });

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
    public async Task<List<SiukakChecklist>> GetAllChecklistsAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSiukakRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        return await layananEvaluatorService.GetAllChecklistsAsync(id);
    }

    [HttpPost("{id}/checklist")]
    public async Task<IActionResult> UpdateChecklistsAsync(long id, [FromBody] List<SiukakChecklist> checklists)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSiukakInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await layananEvaluatorService.UpdateChecklistsAsync(id, layananType, checklists);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpGet("oss/{nib}/legal")]
    [Authorize(Policy = SehatiRole.Company)]
    public async Task<InquiryNibLegalResponseDto> GetOssLegalDataAsync(string nib)
    {
        if (string.IsNullOrWhiteSpace(nib))
            return null;

        var nibForApi = nib;
        var companyNib = userResolverService.GetNib();
        if (!string.IsNullOrWhiteSpace(companyNib))
            nibForApi = companyNib;

        var response = await ossService.InquiryNibLegalAsync(nibForApi);
        if (response.Code == 200)
            return mapper.Map<InquiryNibLegalResponseDto>(response.Data);
        else
            return null;
    }

    [HttpGet("task/ptsa/approval")]
    [Authorize(Policy = SehatiRole.SiukakPtsa)]
    public async Task<PaginatedResult<Siukak>> GetAllPtsaApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = SiukakTask.PtsaApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/assign-evaluator")]
    [Authorize(Policy = SehatiRole.SiukakKasi)]
    public async Task<PaginatedResult<Siukak>> GetAllAssignEvaluatorTasksAsync()
    {
        Queries["taskDefinitionId"] = SiukakTask.AssignEvaluator;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/assign-audit-date")]
    [Authorize(Policy = SehatiRole.SiukakEvaluator)]
    public async Task<PaginatedResult<Siukak>> GetAllAssignAuditDateTasksAsync()
    {
        var isAdmin = userResolverService.IsAdministrator();
        var userId = userResolverService.GetNameIdentifier();
        List<string> evaluatorUserIds = isAdmin ? null : [userId];

        Queries["taskDefinitionId"] = SiukakTask.AssignAuditDate;
        var result = await GetAllByTaskAsync(evaluatorUserIds);
        return result;
    }

    [HttpGet("task/evaluator/verification")]
    [Authorize(Policy = SehatiRole.SiukakEvaluator)]
    public async Task<PaginatedResult<Siukak>> GetAllEvaluatorVerificationTasksAsync()
    {
        var isAdmin = userResolverService.IsAdministrator();
        var userId = userResolverService.GetNameIdentifier();
        List<string> evaluatorUserIds = isAdmin ? null : [userId];

        Queries["taskDefinitionId"] = SiukakTask.EvaluatorVerification;
        var result = await GetAllByTaskAsync(evaluatorUserIds);
        return result;
    }

    [HttpGet("task/nc-upload")]
    [Authorize(Policy = SehatiRole.Company)]
    public async Task<PaginatedResult<Siukak>> GetAllNcUploadTasksAsync()
    {
        Queries["taskDefinitionId"] = SiukakTask.NCUpload;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kasi/approval")]
    [Authorize(Policy = SehatiRole.SiukakKasi)]
    public async Task<PaginatedResult<Siukak>> GetAllKasiApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = SiukakTask.KasiApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kasubdit/approval")]
    [Authorize(Policy = SehatiRole.SiukakKasubdit)]
    public async Task<PaginatedResult<Siukak>> GetAllKasubditApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = SiukakTask.KasubditApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/direktur/approval")]
    [Authorize(Policy = SehatiRole.SiukakDirektur)]
    public async Task<PaginatedResult<Siukak>> GetAllDirekturApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = SiukakTask.DirekturApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kabag-hukum/approval")]
    [Authorize(Policy = SehatiRole.KabagHukumHubla)]
    public async Task<PaginatedResult<Siukak>> GetAllKabagHukumApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = SiukakTask.KabagHukumApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/assign-permit-number")]
    [Authorize(Policy = SehatiRole.SiukakEvaluator)]
    public async Task<PaginatedResult<Siukak>> GetAllAssignPermitNumberTasksAsync()
    {
        var isAdmin = userResolverService.IsAdministrator();
        var userId = userResolverService.GetNameIdentifier();
        List<string> evaluatorUserIds = isAdmin ? null : [userId];

        Queries["taskDefinitionId"] = SiukakTask.AssignPermitNumber;
        var result = await GetAllByTaskAsync(evaluatorUserIds);
        return result;
    }

    [HttpGet("task/dirjen/approval")]
    [Authorize(Policy = SehatiRole.DirjenHubla)]
    public async Task<PaginatedResult<Siukak>> GetAllDirjenApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = SiukakTask.DirjenApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/dirjen/signature")]
    [Authorize(Policy = SehatiRole.DirjenHubla)]
    public async Task<PaginatedResult<Siukak>> GetAllDirjenSignatureTasksAsync()
    {
        Queries["taskDefinitionId"] = SiukakTask.DirjenSignature;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/finalize")]
    [Authorize(Policy = SehatiRole.SiukakEvaluator)]
    public async Task<PaginatedResult<Siukak>> GetAllFinalizeTasksAsync()
    {
        var isAdmin = userResolverService.IsAdministrator();
        var userId = userResolverService.GetNameIdentifier();
        List<string> evaluatorUserIds = isAdmin ? null : [userId];

        Queries["taskDefinitionId"] = SiukakTask.Finalize;
        var result = await GetAllByTaskAsync(evaluatorUserIds);
        return result;
    }

    [HttpPost("{id}/ptsa/approve")]
    [Authorize(Policy = SehatiRole.SiukakPtsa)]
    public async Task<IActionResult> ApprovePtsaAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = SiukakStatus.ApprovedByPtsa;
            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, ReviseAsync, RejectAsync);
            await transaction.CommitAsync();

            await mediator.Publish(new SiukakTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SiukakStatus.EvaluatorAssigned });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/assign-evaluator")]
    [Authorize(Policy = SehatiRole.SiukakKasi)]
    public async Task<IActionResult> AssignEvaluatorAsync(long id, [FromBody] AssignEvaluatorDto model)
    {
        if (model.EmployeeUserIds.Count == 0)
            throw new BadRequestException("Harap lengkapi auditor.");

        await layananEvaluatorService.AssignEvaluatorAsync(id, model);
        var processInstanceKey = await dbContext.Set<Siukak>().Where(e => e.Id == id).Select(e => e.ProcessInstanceKey).FirstAsync();
        await layananService.UpdateVariablesAsync(processInstanceKey.Value, JsonConvert.SerializeObject(new { evaluator_user_ids = model.EmployeeUserIds }));
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/approve-assign-evaluator")]
    [Authorize(Policy = SehatiRole.SiukakKasi)]
    public async Task<IActionResult> ApproveAssignEvaluatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee)
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && permit.Evaluators.Count == 0)
            throw new BadRequestException("Harap lengkapi auditor.");

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = SiukakStatus.EvaluatorAssigned;
            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, ReviseAsync, RejectAsync);
            await transaction.CommitAsync();

            await mediator.Publish(new SiukakTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SiukakStatus.AuditDateAssigned });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/assign-audit-date")]
    [Authorize(Policy = SehatiRole.SiukakEvaluator)]
    public async Task<IActionResult> AssignAuditDateAsync(long id, [FromBody] SiukakAssignAuditDateDto model)
    {
        if (model.Document == null)
            throw new BadRequestException("Harap lengkapi surat perintah tugas.");

        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Evaluators)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSiukakInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        // REMOVE DOCUMENTS AND ADD
        var oldDocuments = permit.Documents.FirstOrDefault(e => e.Type == SiukakDocumentType.SuratPerintahTugasEvaluator);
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
        dbContext.Update(permit);
        await dbContext.SaveChangesAsync();

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/approve-audit-date")]
    [Authorize(Policy = SehatiRole.SiukakEvaluator)]
    public async Task<IActionResult> ApproveAuditDateAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee)
            .Include(e => e.Documents)
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSiukakInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve)
        {
            if (permit.AuditDate == null)
                throw new BadRequestException("Harap isi tanggal audit.");
            if (!permit.Documents.Where(e => e.Type == SiukakDocumentType.SuratPerintahTugasEvaluator).Any())
                throw new BadRequestException("Harap isi surat perintah tugas.");
        }

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = SiukakStatus.AuditDateAssigned;
            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, ReviseAsync, RejectAsync);
            await transaction.CommitAsync();

            await mediator.Publish(new SiukakTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SiukakStatus.VerifiedByEvaluator });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/evaluator/verification")]
    [Authorize(Policy = SehatiRole.SiukakEvaluator)]
    public async Task<IActionResult> UpdateEvaluatorVerificationAsync(long id, [FromBody] SiukakUpdateEvaluatorVerificationDto model)
    {
        List<SiukakDocumentType> mustHaveDocumentTypes = [
            SiukakDocumentType.SuratPerintahTugasEvaluator,
            SiukakDocumentType.DokumentasiPelaksanaanAudit,
        ];

        foreach (var documentType in mustHaveDocumentTypes)
        {
            var document = model.Documents.Find(f => f.Type == documentType) ?? throw new BadRequestException("Harap lengkapi dokumen audit.");
        }

        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Evaluators)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSiukakInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            // REMOVE OLD DOCUMENTS AND ADD
            foreach (var document in model.Documents)
            {
                var oldDocuments = permit.Documents.Where(e => e.Type == document.Type).ToList();
                dbContext.RemoveRange(oldDocuments);

                document.Id = 0;
                document.Date = DateHelper.GetUtcToday(document.Date);
                document.ExpiredDate = DateHelper.GetUtcToday(document.ExpiredDate);
                document.Entity = null;
                document.FkEntityId = permit.Id;
                document.Upload = null;

                permit.Documents.Add(document);
            }

            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();
            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/evaluator/auditor")]
    [Authorize(Policy = SehatiRole.SiukakEvaluator)]
    public async Task<IActionResult> UpdateAuditorEvaluatorAsync(long id, [FromBody] UpdateAuditorDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageSiukakInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await UpdateAuditorAsync(id, model);
        return Ok(new RequestResult() { Message = "Success" });
    }

    private async Task UpdateAuditorAsync(long id, UpdateAuditorDto model)
    {
        if (model.Document.FkUploadId == 0 || model.EmployeeIds.Count == 0)
            throw new BadRequestException("Harap lengkapi dokumen dan auditor.");

        var entity = await dbContext.Set<Siukak>()
            .Include(e => e.Evaluators)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var documentType = SiukakDocumentType.SuratPerintahTugasEvaluator;

        var document = entity.Documents.FirstOrDefault(e => e.Type == documentType);
        if (document == null)
        {
            document = new SiukakDocument
            {
                Id = 0,
                Type = documentType,
                FkEntityId = entity.Id
            };

            entity.Documents.Add(document);
        }

        document.Number = model.Document.Number;
        document.Date = DateHelper.GetUtcToday(model.Document.Date);
        document.Issuer = model.Document.Issuer;
        document.Description = model.Document.Description;
        document.FkUploadId = model.Document.FkUploadId;

        // get user is by employee id
        var employeeIds = model.EmployeeIds;
        var userIds = await dbContext.Set<SehatiUser>()
            .Where(e => employeeIds.Contains(e.FkEmployeeId))
            .Select(e => e.Id)
            .ToListAsync();

        // REMOVE ALL EVALUATORS
        entity.Evaluators = new List<SiukakEvaluator>();
        var evaluators = userIds.Select(userId =>
            new SiukakEvaluator
            {
                Id = 0,
                FkEvaluatorId = userId,
            }
        );
        entity.Evaluators.AddRange(evaluators);

        dbContext.Update(entity);
        await dbContext.SaveChangesAsync();
        await layananService.UpdateVariablesAsync(entity.ProcessInstanceKey.Value, JsonConvert.SerializeObject(new { evaluator_user_ids = userIds }));
    }

    [HttpPost("{id}/evaluator/conclusion")]
    [Authorize(Policy = SehatiRole.SiukakEvaluator)]
    public async Task<IActionResult> UpdateConclusionEvaluatorAsync(long id, [FromBody] SiukakUpdateConclusionDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageSiukakInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Documents == null)
            throw new BadRequestException("Harap lengkapi dokumen audit.");

        await UpdateConclusionAsync(id, model);
        return Ok(new RequestResult() { Message = "Success" });
    }

    private async Task UpdateConclusionAsync(long id, SiukakUpdateConclusionDto model)
    {
        var entity = await dbContext.Set<Siukak>()
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var requiredDocumentTypes = new List<SiukakDocumentType> {
            SiukakDocumentType.AbsensiEvaluator,
            SiukakDocumentType.AuditPlan,
            SiukakDocumentType.HasilVerifikasiAudit,
            SiukakDocumentType.Kesimpulan,
        };

        // check if all required documents are uploaded
        foreach (var documentType in requiredDocumentTypes)
        {
            var document = model.Documents.FirstOrDefault(e => e.Type == documentType);
            if (document == null)
                throw new BadRequestException("Harap lengkapi dokumen audit.");
        }

        var optionalDocumentTypes = new List<SiukakDocumentType> {
            SiukakDocumentType.DokumentasiPelaksanaanAudit,
        };

        var documentTypes = requiredDocumentTypes.Concat(optionalDocumentTypes).ToList();

        dbContext.RemoveRange(entity.Documents.Where(e => documentTypes.Contains(e.Type)));
        foreach (var document in model.Documents)
        {
            document.Id = 0;
            document.Date = DateHelper.GetUtcToday(document.Date);
            document.ExpiredDate = DateHelper.GetUtcToday(document.ExpiredDate);
            document.Entity = null;
            document.FkEntityId = entity.Id;
            document.Upload = null;
        }

        entity.Documents.AddRange(model.Documents);

        entity.EvaluatorConclusions = model.Conclusions;
        entity.IsNc = model.IsNc;

        dbContext.Update(entity);
        await dbContext.SaveChangesAsync();
    }

    [HttpPost("{id}/evaluator/approve-verification")]
    [Authorize(Policy = SehatiRole.SiukakEvaluator)]
    public async Task<IActionResult> ApproveEvaluatorVerificationAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Owner)
            .Include(e => e.EvaluationPayment).ThenInclude(e => e.Billings)
            .Include(e => e.Evaluators)
            .Include(e => e.Documents)
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve)
        {

            List<SiukakDocumentType> mustHaveDocumentTypes = [
                SiukakDocumentType.SuratPerintahTugasEvaluator,
                SiukakDocumentType.AbsensiEvaluator,
                SiukakDocumentType.AuditPlan,
                SiukakDocumentType.Kesimpulan,
                SiukakDocumentType.HasilVerifikasiAudit,
            ];

            foreach (var documentType in mustHaveDocumentTypes)
            {
                var document = permit.Documents.Find(f => f.Type == documentType) ?? throw new BadRequestException("Harap lengkapi dokumen audit.");
            }
        }

        if (model.Status == ApprovalStatus.Approve && permit.IsNc == true && string.IsNullOrEmpty(model.Note))
            throw new BadRequestException("Catatan diperlukan apabila NC dipilih.");

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSiukakInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = permit.IsNc ? SiukakStatus.RequiringNCToBeUploaded : SiukakStatus.VerifiedByEvaluator;
            var isRevision = await dbContext.Set<SiukakTransaction>()
               .Where(e => e.Status == SiukakStatus.ReturnedByKabagHukum)
               .Where(e => e.FkEntityId == id)
               .AsNoTracking()
               .AnyAsync();

            var isEvaluationBillingPaid = permit.EvaluationPayment != null && permit.EvaluationPayment.Billings.Any(e => e.PaidDate != null);

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "is_verification_nc", Value = JsonConvert.SerializeObject(permit.IsNc) },
                new VariableInputDto { Name = "is_revision_kabag_hukum", Value = JsonConvert.SerializeObject(isRevision) },
                new VariableInputDto { Name = "is_evaluation_billing_status", Value = JsonConvert.SerializeObject(isEvaluationBillingPaid ? "paid" : "unpaid") },
            ];

            permit.Evaluators.ForEach(evaluator =>
            {
                evaluator.IsDone = true;
            });

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, ReviseAsync, RejectAsync, variables);
            await transaction.CommitAsync();

            if (permit.IsNc)
                await mediator.Publish(new SiukakTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SiukakStatus.RequiringNCToBeUploaded, Company = permit.Owner });
            else if (isRevision)
                await mediator.Publish(new SiukakTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SiukakStatus.ApprovedByKabagHukum });
            else
                await mediator.Publish(new SiukakTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SiukakStatus.ApprovedByKasi });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/upload-nc")]
    [Authorize(Policy = SehatiRole.Company)]
    public async Task<IActionResult> UploadNcAsync(long id, [FromBody] SiukakUploadNcDto model)
    {
        if (model.Document == null)
            throw new BadRequestException("Harap lengkapi dokumen berita acara presentasi company profile.");

        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSiukakRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        // REMOVE DOCUMENTS AND ADD
        var oldDocuments = permit.Documents.FirstOrDefault(e => e.Type == SiukakDocumentType.DokumenPemenuhanNC);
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

    [HttpPost("{id}/approve-nc-upload")]
    [Authorize(Policy = SehatiRole.Company)]
    public async Task<IActionResult> ApproveNcUploadAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSiukakRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve)
        {
            if (!permit.Documents.Where(e => e.Type == SiukakDocumentType.DokumenPemenuhanNC).Any())
                throw new BadRequestException("Harap unggah Dokumen Pemenuhan Hasil Pemeriksaan/Audit.");
        }

        // get task
        Queries["state"] = TaskState.Created;
        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        var distinctTasks = tasks.DistinctBy(e => e.ProcessInstanceKey).ToList();
        // select process instance keys and distinct
        var processInstanceKeys = distinctTasks.Select(e => long.Parse(e.ProcessInstanceKey)).ToList();
        var taskIdDict = distinctTasks.ToDictionary(e => long.Parse(e.ProcessInstanceKey), e => e.Id);
        taskIdDict.TryGetValue(permit.ProcessInstanceKey.Value, out var taskId);
        model.TaskId = taskId;

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = SiukakStatus.NCUploaded;
            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, null, RejectAsync);
            await transaction.CommitAsync();

            var evaluatorEmployees = await dbContext.Set<SiukakEvaluator>()
                .Include(e => e.Evaluator).ThenInclude(e => e.Employee)
                .Where(e => e.FkEntityId == id)
                .Select(e => e.Evaluator.Employee)
                .AsNoTracking()
                .ToListAsync();

            await mediator.Publish(new SiukakTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SiukakStatus.VerifiedByEvaluator });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/kasi/approve")]
    [Authorize(Policy = SehatiRole.SiukakKasi)]
    public async Task<IActionResult> ApproveKasiAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = SiukakStatus.ApprovedByKasi;
            var returnStatus = SiukakStatus.ReturnedByKasi;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_kasi", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new SiukakTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SiukakStatus.ApprovedByKasubdit, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/kasubdit/approve")]
    [Authorize(Policy = SehatiRole.SiukakKasubdit)]
    public async Task<IActionResult> ApproveKasubditAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = SiukakStatus.ApprovedByKasubdit;
            var returnStatus = SiukakStatus.ReturnedByKasubdit;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_kasubdit", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new SiukakTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SiukakStatus.ApprovedByDirektur, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/direktur/approve")]
    [Authorize(Policy = SehatiRole.SiukakDirektur)]
    public async Task<IActionResult> ApproveDirekturAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = SiukakStatus.ApprovedByDirektur;
            var returnStatus = SiukakStatus.ReturnedByDirektur;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_direktur", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new SiukakTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SiukakStatus.ApprovedByKabagHukum, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/kabag-hukum/approve")]
    [Authorize(Policy = SehatiRole.KabagHukumHubla)]
    public async Task<IActionResult> ApproveKabagHukumAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Checklists)
            .Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = SiukakStatus.ApprovedByKabagHukum;
            var returnStatus = SiukakStatus.ReturnedByKabagHukum;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_kabag_hukum", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();
            
            await mediator.Publish(new SiukakTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SiukakStatus.PermitNumberAssigned, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/assign-permit-number")]
    [Authorize(Policy = SehatiRole.SiukakEvaluator)]
    public async Task<IActionResult> AssignPermitNumberAsync(long id, [FromBody] SiukakAssignPermitNumberDto model)
    {
        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Evaluators)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSiukakInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        permit.PermitNumber = model.PermitNumber;
        dbContext.Update(permit);
        await dbContext.SaveChangesAsync();

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/approve-permit-number")]
    [Authorize(Policy = SehatiRole.SiukakEvaluator)]
    public async Task<IActionResult> ApprovePermitNumberAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<Siukak>()
           .Include(e => e.Evaluators)
           .Include(e => e.Checklists)
           .Where(e => e.Id == id)
           .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSiukakInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && permit.PermitNumber == null)
            throw new BadRequestException("Harap isi nomor izin.");

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = SiukakStatus.PermitNumberAssigned;
            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, null, RejectAsync);
            await transaction.CommitAsync();

            await mediator.Publish(new SiukakTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SiukakStatus.ApprovedByDirjen });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/dirjen/approve")]
    [Authorize(Policy = SehatiRole.DirjenHubla)]
    public async Task<IActionResult> ApproveDirjenAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = SiukakStatus.ApprovedByDirjen;
            var returnStatus = SiukakStatus.ReturnedByDirjen;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_dirjen", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new SiukakTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SiukakStatus.InvoiceGenerated, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/dirjen/sign")]
    [Authorize(Policy = SehatiRole.DirjenHubla)]
    public async Task<IActionResult> SignAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee)
            .Where(e => e.Id == id)
            .FirstAsync();

        var signer = await dbContext.Set<Employee>().FirstAsync(e => e.Nik == userResolverService.GetNik());

        var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var processInstanceKey = permit.ProcessInstanceKey.Value;
            var processInstanceVersion = permit.ProcessInstanceVersion.Value;
            var defaultStatus = SiukakStatus.SignedByDirjen;

            var status = await layananService.HandleApprovalAsync(permit, model.Status, defaultStatus, null, null, RejectAsync);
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
                permit.PermitDate = DateHelper.GetUtcToday(DateTime.Now);

                var (document, esignLog) = await GenerateDocumentAsync(permit, signer, model.Passphrase);
                dbContext.Add(document);
                dbContext.Add(esignLog);
            }

            dbContext.Add(trans);
            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();

            if (model.Status == ApprovalStatus.Approve || model.Status == ApprovalStatus.Return)
            {
                var completeRequest = new TaskCompleteRequestDto();
                await layananService.Complete(model.TaskId, completeRequest);
            }
            else
            {
                await layananService.CancelWorkflowInstance(processInstanceKey);
            }

            await transaction.CommitAsync();
            transaction.Dispose();

            var employees = permit.Evaluators.Select(e => e.Evaluator.Employee).ToList();
            await mediator.Publish(new SiukakTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)SiukakStatus.Finished });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (EsignException<SiukakEsignLog> ex)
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

    [HttpPost("{id}/input-form-number")]
    [Authorize(Policy = SehatiRole.SiukakEvaluator)]
    public async Task<IActionResult> InputFormNumberAsync(long id, [FromBody] SiukakInputFormNumberDto model)
    {
        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Evaluators)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSiukakInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        permit.FormNumber = model.FormNumber;
        dbContext.Update(permit);
        await dbContext.SaveChangesAsync();

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/finalize")]
    [Authorize(Policy = SehatiRole.SiukakEvaluator)]
    public async Task<IActionResult> FinalizeAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Evaluators)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageSiukakInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        // check if form number
        if (string.IsNullOrEmpty(permit.FormNumber))
            throw new BadRequestException("Harap isi Nomor Blanko.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = SiukakStatus.Finished;
            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, null, null);
            await transaction.CommitAsync();

            await mediator.Publish(new LayananApprovedEvent { Number = permit.Number, LayananType = layananType, Company = permit.Owner });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpGet("{id}/billing/evaluation/generate")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<SimponiBilling> GenerateEvaluationBillingAsync(long id)
    {
        var jobHealthStatus = await jobService.CheckHealthAsync();
        if (jobHealthStatus != HealthStatus.Healthy)
            throw new InternalServerErrorException("Service job is down.");

        var isManual = GetQueryString<bool?>("isManual");

        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Owner)
            .Include(e => e.EvaluationPayment).ThenInclude(e => e.PaymentDetails).ThenInclude(e => e.Tariff)
            .Include(e => e.EvaluationPayment).ThenInclude(e => e.Billings)
            .Include(e => e.Billings).ThenInclude(e => e.Billing)
            .Where(e => e.Id == id)
            .FirstAsync();

        using (var transaction = await dbContext.Database.BeginTransactionAsync())
        {
            try
            {
                if (permit.EvaluationPayment != null)
                {
                    dbContext.Remove(permit.EvaluationPayment);
                    dbContext.RemoveRange(permit.EvaluationPayment.PaymentDetails);
                    foreach (var paymentBilling in permit.EvaluationPayment.Billings)
                        paymentBilling.Payment = null;
                    permit.FkEvaluationPaymentId = null;
                }

                var utcNow = DateTime.UtcNow;
                var payment = await layananPaymentService.GenerateLayananPaymentAsync(permit.EvaluationPayment, utcNow, LayananTariffType.Evaluation);
                permit.EvaluationPayment = payment;

                var company = permit.Owner; // SEND BILLING TO OWNER
                var subjectName = string.Format(layananPaymentService.GetSubjectNameFormat(), company.Name);
                subjectName = subjectName.Substring(0, Math.Min(subjectName.Length, 49)); // TRUNCATE TO 50 CHAR
                var paymentRequest = layananPaymentService.GeneratePaymentRequest(payment, subjectName, company.Npwp, null, utcNow);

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

                var billing = new SiukakBilling
                {
                    FkBillingId = simponiBilling.Id,
                    FkEntityId = permit.Id
                };

                var trans = layananService.GetTransactionModel(permit, SiukakStatus.EvaluationBillingGenerated);
                permit.LastStatus = SiukakStatus.EvaluationBillingGenerated;

                dbContext.Add(trans);
                dbContext.Add(billing);
                dbContext.Update(permit);
                await dbContext.SaveChangesAsync();

                await jobService.CheckBillingStatusWithRetryAsync(new CheckBillingStatusJobDto
                {
                    Id = permit.Id,
                    LayananType = LayananType.Siukak,
                    LayananTariffType = LayananTariffType.Evaluation,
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

    [HttpPost("{id}/billing/evaluation/status")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<IActionResult> UpdateEvaluationBillingStatusAsync(long id, [FromBody] UpdateBillingStatusDto model)
    {
        using (var transaction = await dbContext.Database.BeginTransactionAsync())
        {
            try
            {
                await layananPaymentService.UpdateBillingStatusAsync(model.Response);
                await layananService.SendMessageAsync(SiukakTask.EvaluationPaidMessage, id.ToString(),
                    JsonConvert.SerializeObject(new { is_evaluation_billing_status = "paid" })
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

    [HttpGet("{id}/billing/evaluation/renew")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<IActionResult> RenewEvaluationBillingAsync(long id)
    {
        var isManual = GetQueryString<bool?>("isManual");
        if (isManual.HasValue && isManual.Value)
        {
            await layananService.SendMessageAsync(SiukakTask.EvaluationPaidMessage, id.ToString(),
                JsonConvert.SerializeObject(new { is_evaluation_billing_status = "renew", is_evaluation_billing_manual = true })
            );
        }
        else
        {
            var unpaidAutomaticBillings = await dbContext.Set<SiukakBilling>()
                .Include(e => e.Billing)
                .Where(e => e.FkEntityId == id)
                .Where(e => e.Billing.IsManual == false && e.Billing.PaidDate == null && e.Billing.JobCancellationDate == null)
                .AsNoTracking()
                .ToListAsync();

            if (unpaidAutomaticBillings.Count < 2)
                await layananService.SendMessageAsync(SiukakTask.EvaluationPaidMessage, id.ToString(),
                    JsonConvert.SerializeObject(new { is_evaluation_billing_status = "renew", is_evaluation_billing_manual = false })
                );
        }

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpGet("{id}/invoice/evaluation/generate")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<long> GenerateEvaluationInvoiceAsync(long id)
    {
        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Owner).ThenInclude(e => e.Region)
            .Include(e => e.EvaluationPayment).ThenInclude(e => e.PaymentDetails).ThenInclude(e => e.Tariff)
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
            var document = await GenerateEvaluationInvoiceDocumentAsync(permit, billingId.Value);
            var trans = layananService.GetTransactionModel(permit, SiukakStatus.EvaluationInvoiceGenerated);
            permit.LastStatus = SiukakStatus.EvaluationInvoiceGenerated;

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

    [HttpGet("{id}/receipt/evaluation/generate")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<long> GenerateEvaluationReceiptAsync(long id)
    {
        var permit = await dbContext.Set<Siukak>()
            .Include(e => e.Owner)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.EvaluationPayment).ThenInclude(e => e.PaymentDetails).ThenInclude(e => e.Tariff)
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
            var document = await GenerateEvaluationReceiptDocumentAsync(permit, billingId);
            var trans = layananService.GetTransactionModel(permit, SiukakStatus.EvaluationReceiptGenerated);
            permit.LastStatus = SiukakStatus.EvaluationReceiptGenerated;

            dbContext.Add(document);
            dbContext.Add(trans);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return document.Id;
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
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

        var permit = await dbContext.Set<Siukak>()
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
                var payment = await layananPaymentService.GenerateLayananPaymentAsync(permit, utcNow, LayananTariffType.Permit);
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

                var billing = new SiukakBilling
                {
                    FkBillingId = simponiBilling.Id,
                    FkEntityId = permit.Id
                };

                var trans = layananService.GetTransactionModel(permit, SiukakStatus.BillingGenerated);
                permit.LastStatus = SiukakStatus.BillingGenerated;

                dbContext.Add(trans);
                dbContext.Add(billing);
                dbContext.Update(permit);
                await dbContext.SaveChangesAsync();

                await jobService.CheckBillingStatusWithRetryAsync(new CheckBillingStatusJobDto
                {
                    Id = permit.Id,
                    LayananType = LayananType.Siukak,
                    LayananTariffType = LayananTariffType.Permit,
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
                await layananService.SendMessageAsync(SiukakTask.PaidMessage, id.ToString(),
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
            await layananService.SendMessageAsync(SiukakTask.EvaluationPaidMessage, id.ToString(),
                JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = true })
            );
        }
        else
        {
            var unpaidAutomaticBillings = await dbContext.Set<SiukakBilling>()
                .Include(e => e.Billing)
                .Where(e => e.FkEntityId == id)
                .Where(e => e.Billing.IsManual == false && e.Billing.PaidDate == null && e.Billing.JobCancellationDate == null)
                .AsNoTracking()
                .ToListAsync();

            if (unpaidAutomaticBillings.Count < 2)
                await layananService.SendMessageAsync(SiukakTask.PaidMessage, id.ToString(),
                    JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = false })
                );
        }

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpGet("{id}/invoice/generate")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<long> GenerateInvoiceAsync(long id)
    {
        var permit = await dbContext.Set<Siukak>()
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
            var trans = layananService.GetTransactionModel(permit, SiukakStatus.InvoiceGenerated);
            permit.LastStatus = SiukakStatus.InvoiceGenerated;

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
        var permit = await dbContext.Set<Siukak>()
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
            var trans = layananService.GetTransactionModel(permit, SiukakStatus.ReceiptGenerated);
            permit.LastStatus = SiukakStatus.ReceiptGenerated;

            dbContext.Add(document);
            dbContext.Add(trans);

            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return document.Id;
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    private async Task<long> CreateAsync(Siukak model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var permit = new Siukak();
            permit.OssData = model.OssData;
            permit.FkCompanyId = model.FkCompanyId;
            permit.FkOwnerId = model.FkOwnerId;
            permit.CompanyOwnerName = model.CompanyOwnerName;
            permit.CompanyOwnerAddress = model.CompanyOwnerAddress;

            foreach (var expert in model.Experts)
            {
                expert.Id = 0;
                expert.Document = null;
                expert.Entity = null;
                expert.FkEntityId = permit.Id;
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

    private async Task<long> UpdateAsync(Siukak permit, Siukak model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            permit.CompanyOwnerName = model.CompanyOwnerName;
            permit.CompanyOwnerAddress = model.CompanyOwnerAddress;

            dbContext.RemoveRange(permit.Experts);
            foreach (var expert in model.Experts)
            {
                expert.Id = 0;
                expert.Document = null;
                expert.Entity = null;
                expert.FkEntityId = permit.Id;
            }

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

            permit.Experts.AddRange(model.Experts);
            permit.Documents.AddRange(model.Documents);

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

    private async Task<PaginatedResult<Siukak>> GetAllByTaskAsync(List<string> evaluatorUserIds = null)
    {
        Queries["state"] = TaskState.Created;
        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        var processInstanceKeys = tasks.Select(e => long.Parse(e.ProcessInstanceKey)).ToList();

        var query = (IQueryable<Siukak>)dbContext.Set<Siukak>();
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

        return new PaginatedResult<Siukak> { Entities = entities, Count = tasks.Count };
    }

    private async Task<SiukakDocument> GenerateEvaluationInvoiceDocumentAsync(Siukak permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportInvoiceDto
        {
            PermitNumber = permit.Number,
            LayananType = LayananType.Siukak,
            Company = permit.Owner,
            Payment = permit.EvaluationPayment,
            Billing = billing
        };

        using var documentStream = await documentService.GenerateSiukakEvaluationInvoiceAsync(request, 11);
        var fileName = "siukak-evaluation-invoice-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new SiukakDocument
        {
            Type = SiukakDocumentType.EvaluationInvoice,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task<SiukakDocument> GenerateEvaluationReceiptDocumentAsync(Siukak permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportReceiptDto
        {
            Number = permit.Number,
            LayananType = LayananType.Siukak,
            Company = permit.Owner,
            Payment = permit.EvaluationPayment,
            Billing = billing
        };

        using var documentStream = await documentService.GenerateSiukakEvaluationReceiptAsync(request, 11);
        var fileName = "siukak-evaluation-receipt-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new SiukakDocument
        {
            Type = SiukakDocumentType.EvaluationReceipt,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task<SiukakDocument> GenerateInvoiceDocumentAsync(Siukak permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportInvoiceDto
        {
            PermitNumber = permit.Number,
            LayananType = LayananType.Siukak,
            Company = permit.Owner,
            Payment = permit.Payment,
            Billing = billing,
        };

        using var documentStream = await documentService.GenerateSiukakInvoiceAsync(request, 11);
        var fileName = "siukak-invoice-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new SiukakDocument
        {
            Type = SiukakDocumentType.Invoice,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task<SiukakDocument> GenerateReceiptDocumentAsync(Siukak permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportReceiptDto
        {
            Number = permit.Number,
            LayananType = LayananType.Siukak,
            Company = permit.Owner,
            Payment = permit.Payment,
            Billing = billing,
        };

        using var documentStream = await documentService.GenerateSiukakReceiptAsync(request, 11);
        var fileName = "siukak-receipt-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new SiukakDocument
        {
            Type = SiukakDocumentType.Receipt,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task<(SiukakDocument, SiukakEsignLog)> GenerateDocumentAsync(Siukak permit, Employee signer, string passphrase)
    {
        var request = mapper.Map<SiukakGeneratePermitRequestDto>(permit);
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

        using (var documentStream = await documentService.GenerateSiukakPermitAsync(request, 11))
        {
            var fileName = "siukak-" + Guid.NewGuid().ToString("N") + ".pdf";
            var signResponse = await documentService.SignAsync(documentStream, new SignDocumentRequestDto
            {
                Path = fileName,
                Nik = signer.Nik,
                Passphrase = passphrase
            });

            var esignLog = new SiukakEsignLog
            {
                LogDate = DateTime.UtcNow,
                Signer = signer.Nik,
                Succeed = string.IsNullOrEmpty(signResponse.Error),
                Message = string.IsNullOrEmpty(signResponse.Error) ? signResponse.Message : signResponse.Error,
                FkEntityId = permit.Id
            };

            var content = Convert.FromBase64String(signResponse.Base64File);
            using (var ms = new MemoryStream(content))
            {
                var upload = await uploadController.UploadFileAsync(ms, fileName, ms.Length, UploadType.Document);
                var document = new SiukakDocument
                {
                    Type = SiukakDocumentType.SuratIjin,
                    FkEntityId = permit.Id,
                    FkUploadId = upload.Id,
                };

                return (document, esignLog);
            }
        }
    }

    private async Task RejectAsync(Siukak model)
    {
        await CancelAllBillingJobAsync(model);

        // REMOVE TTE DOCUMENTS
        var permitDocument = await dbContext.Set<SiukakDocument>()
            .Include(e => e.Upload)
            .Where(e => e.FkEntityId == model.Id)
            .Where(e => e.Type == SiukakDocumentType.SuratIjin)
            .FirstOrDefaultAsync();

        if (permitDocument != null)
        {
            var upload = permitDocument.Upload;
            dbContext.Remove(upload);
            dbContext.Remove(permitDocument);
            await dbContext.SaveChangesAsync();

            await uploadController.RemoveFileAsync(upload);
        }

        var company = await dbContext.Set<Company>()
           .Where(e => e.Id == model.FkOwnerId)
           .Select(e => new Company { Email = e.Email, PhoneNumber = e.PhoneNumber })
           .AsNoTracking()
           .FirstAsync();

        await mediator.Publish(new LayananRejectedEvent { Number = model.Number, LayananType = layananType, Company = company });
    }

    private async Task ReviseAsync(Siukak model)
    {
        await CancelAllBillingJobAsync(model);
        model.ProcessInstanceKey = null;
        model.ProcessInstanceVersion = null;

        var company = await dbContext.Set<Company>()
           .Where(e => e.Id == model.FkOwnerId)
           .Select(e => new Company { Email = e.Email, PhoneNumber = e.PhoneNumber })
           .AsNoTracking()
           .FirstAsync();

        await mediator.Publish(new LayananRevisedEvent { Number = model.Number, LayananType = layananType, Company = company });
    }

    private async Task CancelAllBillingJobAsync(Siukak permit)
    {
        var toBeJobCancelledBillings = await dbContext.Set<SiukakBilling>()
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

    private async Task<Siukak> GetForValidationByIdAsync(long id)
    {
        return await dbContext.Set<Siukak>()
            .Include(e => e.Evaluators)
            .Where(e => e.Id == id)
            .Select(e => new Siukak
            {
                Id = e.Id,
                LastStatus = e.LastStatus,
                FkOwnerId = e.FkOwnerId,
                Evaluators = e.Evaluators.Select(ev => new SiukakEvaluator
                {
                    FkEvaluatorId = ev.FkEvaluatorId,
                }).ToList()
            })
            .AsNoTracking()
            .FirstAsync();
    }

    protected override Task<IQueryable<Siukak>> ApplyQueryAsync(IQueryable<Siukak> query)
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
            query = query.Where(e => EF.Functions.ILike(e.Number, "%" + keywords + "%"));

        query = ApplyRoleFilter(query);

        // apply manual select for list type query to improve performance
        if (queryType == "list")
        {
            query = query.Select(e => new Siukak
            {
                Id = e.Id,
                FormNumber = e.FormNumber,
                AuditDate = e.AuditDate,
                Number = e.Number,
                PermitNumber = e.PermitNumber,
                PermitDate = e.PermitDate,
                ProcessInstanceKey = e.ProcessInstanceKey,
                SubmissionDate = e.SubmissionDate,
                LastStatus = e.LastStatus,
                Company = e.Company,
                Documents = e.Documents,
                Evaluators = e.Evaluators
            });
        }

        query = query.AsNoTracking();

        return base.ApplyQueryAsync(query);
    }

    protected IQueryable<Siukak> ApplyRoleFilter(IQueryable<Siukak> query)
    {
        var nib = userResolverService.GetNib();
        var userId = userResolverService.GetNameIdentifier();
        var isAdmin = userResolverService.IsAdministrator();
        var isEvaluator = userResolverService.IsSiukakEvaluator();

        if (!string.IsNullOrWhiteSpace(nib))
            query = query.Where(e => e.FkOwnerId == nib);
        else if (!isAdmin)
            query = query.Where(e => e.LastStatus != null);

        if (isEvaluator)
            query = query.Where(e => e.Evaluators.Any(ev => ev.FkEvaluatorId == userId));

        return query;
    }

    protected IQueryable<Siukak> ApplyCompleteQuery(IQueryable<Siukak> query)
    {
        query = query
            .Include(e => e.Evaluators)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Experts).ThenInclude(e => e.Document)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<Siukak> ApplyViewQuery(IQueryable<Siukak> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Experts).ThenInclude(e => e.Document)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<Siukak> ApplyEditQuery(IQueryable<Siukak> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Experts).ThenInclude(e => e.Document)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<Siukak> ApplyListQuery(IQueryable<Siukak> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
        {
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);
        }

        return query;
    }

    protected IQueryable<Siukak> ApplyTaskListQuery(IQueryable<Siukak> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }
}
