using AutoMapper;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using MicrovacWebCore.Helpers;
using Model;
using Model.Camunda;
using Model.Common;
using Model.Constant;
using Model.Dto;
using Model.Layanan;
using Model.Layanan.Dto;
using Model.Layanan.TUKS.Base;
using Model.Layanan.TUKS.Pengoperasian;
using Model.Layanan.TUKS.Pengoperasian.Dto;
using Model.Oss;
using Model.Report;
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
[Route("api/v1/tuks/pengoperasian")]
[Authorize(Policy = "Bearer")]
public class PengoperasianTuksController : CrudControllerAsync<PengoperasianTuks, long>
{
    private const string publicUploadPath = "Assets/Tuks/Public";
    private const string privateUploadPath = "Assets/Tuks/Private";

    private readonly ILogger<PengoperasianTuksController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly IConfiguration configuration;
    private readonly UserResolverService userResolverService;
    private readonly IDocumentService documentService;
    private readonly IJobService jobService;
    private readonly IMapper mapper;
    private readonly IMediator mediator;
    private readonly IStorageService storageService;

    private readonly TuksController tuksController;
    private readonly SehatiUploadController uploadController;

    private readonly LayananType layananType = LayananType.PengoperasianTuks;
    private readonly ILayananService<PengoperasianTuks, PengoperasianTuksStatus, PengoperasianTuksTransaction, PengoperasianTuksNote> layananService;
    private readonly ILayananOssService<PengoperasianTuks> layananOssService;
    private readonly ILayananEvaluatorService<PengoperasianTuks, PengoperasianTuksEvaluator, PengoperasianTuksChecklist> layananEvaluatorService;

    public PengoperasianTuksController(
        SehatiDbContext dbContext,
        ILogger<PengoperasianTuksController> logger,
        IAuthorizationService authorizationService,
        IConfiguration configuration,
        UserResolverService userResolverService,
        IDocumentService documentService,
        IJobService jobService,
        IMapper mapper,
        IMediator mediator,
        IStorageService storageService,
        TuksController tuksController,
        SehatiUploadController uploadController,
        LayananServiceFactory layananServiceFactory,
        LayananOssServiceFactory layananOssServiceFactory,
        LayananEvaluatorServiceFactory layananEvaluatorServiceFactory
    ) : base(dbContext)
    {
        this.logger = logger;
        this.authorizationService = authorizationService;
        this.configuration = configuration;
        this.userResolverService = userResolverService;
        this.documentService = documentService;
        this.jobService = jobService;
        this.mapper = mapper;
        this.mediator = mediator;
        this.storageService = storageService;

        this.tuksController = tuksController;
        this.uploadController = uploadController;
        this.uploadController.uploadPath = publicUploadPath;

        layananService = layananServiceFactory.Create<
            PengoperasianTuks,
            PengoperasianTuksStatus,
            PengoperasianTuksTransaction,
            PengoperasianTuksNote
            >(layananType);
        layananOssService = layananOssServiceFactory.Create<PengoperasianTuks>(layananType);
        layananEvaluatorService = layananEvaluatorServiceFactory.Create<PengoperasianTuks, PengoperasianTuksEvaluator, PengoperasianTuksChecklist>(layananType);
    }

    [Authorize(Policy = SehatiPrivilege.ReadPengoperasianTuks)]
    public override Task<IList<PengoperasianTuks>> GetAllAsync()
    {
        return base.GetAllAsync();
    }

    [Authorize(Policy = SehatiPrivilege.ReadPengoperasianTuks)]
    public override Task<PengoperasianTuks> GetAsync(long id)
    {
        return base.GetAsync(id);
    }

    [Authorize(Policy = SehatiPrivilege.ReadPengoperasianTuks)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    public override Task<long> PostAsync([FromBody] PengoperasianTuks model)
    {
        throw new NotImplementedException();
    }

    public override async Task<long> PutAsync([FromBody] PengoperasianTuks model)
    {
        var permit = await dbContext.Set<PengoperasianTuks>()
            .Where(e => e.Id == model.Id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        // AUTHORIZE BERITA ACARA
        var beritaAcara = await dbContext.Set<BeritaAcaraPengoperasianTuks>()
            .Where(e => e.Id == model.FkBeritaAcaraId)
            .Select(e => new BeritaAcaraPengoperasianTuks { FkOwnerId = e.FkOwnerId })
            .FirstAsync();

        var beritaAcaraAuthorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageModelHasCompanyRequirement());
        if (!beritaAcaraAuthorizationResult.Succeeded)
            throw new ForbiddenException();

        var hasOngoingPermit = await dbContext.Set<PengoperasianTuks>()
            .Where(e => e.FkBeritaAcaraId == model.FkBeritaAcaraId)
            .Where(e => e.Tuks.Status == TuksStatus.OnProgress || e.Tuks.Status == TuksStatus.Final)
            .Where(e => e.Id != model.Id)
            .AsNoTracking()
            .AnyAsync();

        if (hasOngoingPermit)
            throw new BadRequestException("Ada permohonan lain yang masih berjalan atau selesai dengan berita acara yang sama.");
        if (permit.LastStatus == PengoperasianTuksStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == PengoperasianTuksStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");
        if (permit.LastStatus != null && permit.LastStatus != PengoperasianTuksStatus.Revised)
            throw new BadRequestException("Permohonan ini sudah diajukan.");

        permit.IsPartial = beritaAcara.IsPartial;
        var permitId = await UpdateAsync(permit, model);
        return permitId;
    }

    public override Task<long> DeleteAsync(long id)
    {
        throw new NotImplementedException();
    }

    [HttpGet("{id}/note")]
    public async Task<IList<PengoperasianTuksNote>> GetAllNotesAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePengoperasianTuksRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var nib = userResolverService.GetNib();
        return await layananService.GetAllNotesAsync(id, nib == null ? null : true);
    }

    [HttpPost("{id}/note")]
    public async Task<PengoperasianTuksNote> CreateNoteAsync(long id, [FromBody] PengoperasianTuksNote model)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePengoperasianTuksInternalRequirement());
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
        var permitQuery = (IQueryable<PengoperasianTuks>)dbContext.Set<PengoperasianTuks>();
        permitQuery = ApplyReportQuery(permitQuery);
        permitQuery = permitQuery.AsNoTracking();
        var permit = await permitQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var request = mapper.Map<PengoperasianTuksGeneratePermitRequestDto>(permit);
        var documentStream = await documentService.GeneratePengoperasianTuksPermitAsync(request, 11);
        return new FileStreamResult(documentStream, "application/pdf");
    }

    [HttpGet("{id}/transaction/last")]
    public async Task<PengoperasianTuksTransaction> GetLastTransactionAsync(long id)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManagePengoperasianTuksRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var statuses = GetQueryStrings<int>("st");
        var transaction = await dbContext.Set<PengoperasianTuksTransaction>()
            .Where(e => e.FkEntityId == id && statuses.Contains((int)e.Status))
            .OrderByDescending(e => e.Id)
            .AsNoTracking()
            .FirstOrDefaultAsync();

        return transaction;
    }

    [HttpPost("{id}/assign-evaluator")]
    [Authorize(Policy = SehatiRole.TuksKasi)]
    public async Task<IActionResult> AssignEvaluatorAsync(long id, [FromBody] AssignEvaluatorDto model)
    {
        if (model.EmployeeUserIds.Count == 0)
            throw new BadRequestException("Harap lengkapi evaluator.");

        await layananEvaluatorService.AssignEvaluatorAsync(id, model);
        var processInstanceKey = await dbContext.Set<PengoperasianTuks>().Where(e => e.Id == id).Select(e => e.ProcessInstanceKey).FirstAsync();
        await layananService.UpdateVariablesAsync(processInstanceKey.Value, JsonConvert.SerializeObject(new { evaluator_user_ids = model.EmployeeUserIds }));
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("upload/file")]
    [HttpPut("upload/file")]
    [Authorize(Policy = SehatiRole.Company)]
    public async Task<Upload> UploadFileAsync([FromForm] UploadFileDto model)
    {
        var upload = await uploadController.UploadFileAsync(model, "application/pdf");
        return upload;
    }

    [HttpGet("download/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    [Authorize(Policy = SehatiPrivilege.ReadPengoperasianTuks)]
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
        return await DownloadAsync(folder, file);
    }

    [HttpGet("mock")]
    public async Task MockAsync()
    {
        var layananCode = await dbContext.Set<LayananCode>().FirstAsync(e => e.Type == LayananType.PengoperasianTuks);
        var receiveNibData = await MockDataHelper.MockOssRequestAsync(layananCode);
        receiveNibData.Data.Nib = userResolverService.GetNib() ?? "9120309310613";
        await layananOssService.ReceiveNibAsync(receiveNibData);
    }

    [HttpGet("{id}/submit")]
    public async Task<long> SubmitAsync(long id)
    {
        var permit = await dbContext.Set<PengoperasianTuks>()
            .Include(e => e.Owner)
            .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (permit.ProcessInstanceKey != null)
            throw new BadRequestException("Permohonan ini sudah diajukan.");
        if (permit.LastStatus == PengoperasianTuksStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");
        if (permit.FkBeritaAcaraId == null)
            throw new BadRequestException("Anda belum memilih berita acara.");

        IProcessInstanceResponse response = null;

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            permit.Number = string.IsNullOrWhiteSpace(permit.Number)
               ? await layananService.GetNumberAsync(LayananType.PengoperasianTuks, SehatiCommon.DirektoratKepelabuhananSatkerCode, false)
               : permit.Number;

            var variables = new Dictionary<string, object>
            {
                { "id", id },
                { "type", LayananType.PengoperasianTuks },
                { "number", permit.Number },
                { "oss_license_id", permit.OssLicenseId },
                { "nib", permit.FkCompanyId }
            };

            response = await layananService.StartWorkflowInstance(SehatiBpmn.PengoperasianTuks, JsonConvert.SerializeObject(variables));

            permit.PermitNumber = null;
            permit.SubmissionDate = DateTime.UtcNow;
            permit.ProcessInstanceKey = response.ProcessInstanceKey;
            permit.ProcessInstanceVersion = response.Version;
            permit.LastStatus = PengoperasianTuksStatus.Submitted;

            // ASSIGN EVALUATOR
            var evaluator = await dbContext.Set<PengoperasianTuksEvaluator>()
                .Include(e => e.Evaluator).ThenInclude(e => e.Employee)
                .Where(e => e.FkEntityId == id)
                .FirstOrDefaultAsync();

            SehatiUser evaluatorUser = evaluator?.Evaluator;
            if (evaluator == null)
            {
                evaluatorUser = await layananEvaluatorService.GetLeastTaskedEvaluatorAsync(SehatiRole.TuksPengoperasianEvaluator, 14);
                if (evaluatorUser == null)
                    throw new BadRequestException("Tidak ada evaluator aktif.");
                evaluator = new PengoperasianTuksEvaluator { FkEntityId = permit.Id, FkEvaluatorId = evaluatorUser.Id };
                await layananService.UpdateVariablesAsync(permit.ProcessInstanceKey.Value, JsonConvert.SerializeObject(new { evaluator_user_ids = new List<string> { evaluatorUser.Id } }));
                dbContext.Add(evaluator);
            }

            var trans = layananService.GetTransactionModel(permit, PengoperasianTuksStatus.Submitted);
            dbContext.Add(trans);

            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            _ = layananOssService.SendLicenseStatusAsync(permit, permit.FkCompanyId, evaluatorUser.Employee.Nip, evaluatorUser.Employee.Name, OssLicenseStatus.Submit);

            await mediator.Publish(new LayananSubmittedEvent { Number = permit.Number, LayananType = layananType, Company = permit.Owner });
            await mediator.Publish(new TuksTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PengoperasianTuksStatus.ApprovedByEvaluator });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, LayananType = layananType, ApplicantId = permit.FkOwnerId, Status = ((int)PengoperasianTuksStatus.Submitted).ToString() });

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
    [Authorize(Policy = SehatiPrivilege.ReadPengoperasianTuks)]
    public async Task<List<PengoperasianTuksChecklist>> GetAllChecklistsAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        return await layananEvaluatorService.GetAllChecklistsAsync(id);
    }

    [HttpPost("{id}/checklist")]
    public async Task<IActionResult> UpdateChecklistsAsync(long id, [FromBody] List<PengoperasianTuksChecklist> checklists)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await layananEvaluatorService.UpdateChecklistsAsync(id, layananType, checklists);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/expired-months")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<IActionResult> UpdateExpiredMonthsAsync(long id, [FromBody] int? permitExpiredMonths)
    {
        var permit = await dbContext.Set<PengoperasianTuks>()
            .FirstAsync(e => e.Id == id);

        if (permitExpiredMonths.HasValue)
        {
            permit.PermitExpiredMonths = permitExpiredMonths.Value;
            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
        }

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/additional-provisions")]
    [Authorize(Policy = SehatiRole.TuksPengoperasianEvaluator)]
    public async Task<IActionResult> UpdateAdditionalProvisionsAsync(long id, [FromBody] List<string> additionalProvisions)
    {
        var permitForValidation = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permitForValidation, new ManagePengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var permit = await dbContext.Set<PengoperasianTuks>().FirstAsync(e => e.Id == id);
        permit.AdditionalProvisions = additionalProvisions;
        dbContext.Update(permit);
        await dbContext.SaveChangesAsync();
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpGet("task/evaluator/approval")]
    [Authorize(Policy = SehatiRole.TuksPengoperasianEvaluator)]
    public async Task<PaginatedResult<PengoperasianTuks>> GetAllEvaluatorApprovalTasksAsync()
    {
        var isAdmin = userResolverService.IsAdministrator();
        var userId = userResolverService.GetNameIdentifier();
        List<string> evaluatorUserIds = isAdmin ? null : [userId];

        Queries["taskDefinitionId"] = PengoperasianTuksTask.EvaluatorApproval;
        var result = await GetAllByTaskAsync(evaluatorUserIds);
        return result;
    }

    [HttpGet("task/coordinator/approval")]
    [Authorize(Policy = SehatiRole.TuksKasi)]
    public async Task<PaginatedResult<PengoperasianTuks>> GetAllCoordinatorApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PengoperasianTuksTask.CoordinatorApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kasubdit/approval")]
    [Authorize(Policy = SehatiRole.TuksKasubdit)]
    public async Task<PaginatedResult<PengoperasianTuks>> GetAllKasubditApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PengoperasianTuksTask.KasubditApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/direktur/approval")]
    [Authorize(Policy = SehatiRole.TuksDirektur)]
    public async Task<PaginatedResult<PengoperasianTuks>> GetAllDirekturApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PengoperasianTuksTask.DirekturApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kabag-hukum/approval")]
    [Authorize(Policy = SehatiRole.KabagHukumHubla)]
    public async Task<PaginatedResult<PengoperasianTuks>> GetAllKabagHukumApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PengoperasianTuksTask.KabagHukumApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpPost("{id}/evaluator/approve")]
    [Authorize(Policy = SehatiRole.TuksPengoperasianEvaluator)]
    public async Task<IActionResult> ApproveEvaluatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<PengoperasianTuks>()
            .Include(e => e.Evaluators)
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PengoperasianTuksStatus.ApprovedByEvaluator;

            var transactions = await dbContext.Set<PengoperasianTuksTransaction>()
               .Where(e => e.FkEntityId == id && e.ProcessInstanceKey == permit.ProcessInstanceKey)
               .OrderByDescending(e => e.Id)
               .AsNoTracking()
               .ToListAsync();

            string revision;
            PengoperasianTuksStatus nextStatus;
            var firstTransactionAfterSubmission = transactions.FirstOrDefault(e => e.Status != PengoperasianTuksStatus.Submitted);
            switch (firstTransactionAfterSubmission?.Status)
            {
                case PengoperasianTuksStatus.ReturnedByKasubdit:
                    revision = SehatiRole.TuksKasubdit;
                    nextStatus = PengoperasianTuksStatus.ApprovedByKasubdit;
                    break;
                case PengoperasianTuksStatus.ReturnedByKabagHukum:
                    revision = SehatiRole.KabagHukumHubla;
                    nextStatus = PengoperasianTuksStatus.ApprovedByKabagHukum;
                    break;
                default:
                    revision = "None";
                    nextStatus = PengoperasianTuksStatus.ApprovedByCoordinator;
                    break;
            }

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "revision", Value = JsonConvert.SerializeObject(revision) }
            ];

            permit.Evaluators.ForEach(evaluator =>
            {
                evaluator.IsDone = true;
            });

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, ReviseAsync, RejectAsync, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new TuksTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)nextStatus, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/coordinator/approve")]
    [Authorize(Policy = SehatiRole.TuksKasi)]
    public async Task<IActionResult> ApproveCoordinatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permit = await dbContext.Set<PengoperasianTuks>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PengoperasianTuksStatus.ApprovedByCoordinator;
            var returnStatus = PengoperasianTuksStatus.ReturnedByCoordinator;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_coordinator", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new TuksTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PengoperasianTuksStatus.ApprovedByKasubdit, ApprovalStatus = model.Status });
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
    [Authorize(Policy = SehatiRole.TuksKasubdit)]
    public async Task<IActionResult> ApproveKasubditAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permit = await dbContext.Set<PengoperasianTuks>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PengoperasianTuksStatus.ApprovedByKasubdit;
            var returnStatus = PengoperasianTuksStatus.ReturnedByKasubdit;

            var isRevision = await dbContext.Set<PengoperasianTuksTransaction>()
                .Where(e => e.Status == PengoperasianTuksStatus.ReturnedByDirektur)
                .Where(e => e.FkEntityId == id && e.ProcessInstanceKey == permit.ProcessInstanceKey)
                .AnyAsync();

            List<VariableInputDto> variables = [
                new() { Name = "is_approved_kasubdit", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) },
                new() { Name = "is_revision_direktur", Value = JsonConvert.SerializeObject(isRevision) },
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new TuksTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PengoperasianTuksStatus.ApprovedByKabagHukum, ApprovalStatus = model.Status });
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

        var permit = await dbContext.Set<PengoperasianTuks>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PengoperasianTuksStatus.ApprovedByKabagHukum;
            var returnStatus = PengoperasianTuksStatus.ReturnedByKabagHukum;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_kabag_hukum", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new TuksTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PengoperasianTuksStatus.ApprovedByDirektur, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // APPROVE DIREKTUR
    [HttpPost("{id}/approve")]
    [Authorize(Policy = SehatiRole.TuksDirektur)]
    public async Task<IActionResult> ApproveAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permitQuery = (IQueryable<PengoperasianTuks>)dbContext.Set<PengoperasianTuks>();
        permitQuery = ApplyReportQuery(permitQuery);
        permitQuery = permitQuery.Where(e => e.Id == id);

        var permit = await permitQuery.FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        var signer = await dbContext.Set<Employee>().FirstAsync(e => e.Nik == userResolverService.GetNik());

        if (model.Status == ApprovalStatus.Approve && string.IsNullOrWhiteSpace(permit.PermitNumber))
        {
            permit.PermitDate = DateHelper.GetUtcToday(DateTime.Now);

            var defaultExpiredDate = permit.PermitDate.Value.AddYears(5);
            var allExpiredDates = new List<DateTime> { defaultExpiredDate };
            if (permit.PermitExpiredMonths.HasValue)
            {
                allExpiredDates.Add(permit.PermitDate.Value.AddMonths(permit.PermitExpiredMonths.Value));
            }
            else
            {
                var documentExpiredDates = permit.Tuks.Documents
                    .Where(e => e.ExpiredDate != null && e.ExpiredDate > permit.PermitDate)
                    .Select(e => e.ExpiredDate.Value)
                    .ToList();

                allExpiredDates.AddRange(documentExpiredDates);
            }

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
            var defaultStatus = PengoperasianTuksStatus.ApprovedByDirektur;
            var returnStatus = PengoperasianTuksStatus.ReturnedByDirektur;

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

            await mediator.Publish(new TuksTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PengoperasianTuksStatus.Finished, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (EsignException<PengoperasianTuksEsignLog> ex)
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

    [HttpGet("{id}/finalize")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<long> FinalizeAsync(long id)
    {
        var permit = await dbContext.Set<PengoperasianTuks>()
            .Include(e => e.Owner)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.BeritaAcara)
            .Include(e => e.Tuks)
            .Where(e => e.Id == id)
            .FirstAsync();

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            if (!permit.IsPartial)
            {
                //INVALID DATE PERMIT PEMBANGUNAN
                await tuksController.InvalidateAsync(permit.BeritaAcara.FkSourceTuksId.Value);
            }

            // SEARCH EXISTING Tuks WITH PARTIAL PERMIT
            var existingTuksWithOperationalPermitIds = await dbContext.Set<Tuks>()
                .Where(e => e.InvalidatedDate == null)
                .Where(e => e.Status == TuksStatus.Final)
                .Where(e => e.Key == permit.Tuks.Key)
                .Where(e => e.LayananType == LayananType.PengoperasianTuks
                    || (e.LayananType == LayananType.PerpanjanganPengoperasianTuks)
                    || (e.LayananType == LayananType.PenyesuaianTuks))
                .AsNoTracking()
                .Select(e => e.Id)
                .ToListAsync();

            foreach (var existingTuksWithOperationalPermitId in existingTuksWithOperationalPermitIds)
                await tuksController.InvalidateAsync(existingTuksWithOperationalPermitId);

            //INVALID DATE BA-PENGOPERASIAN
            await tuksController.InvalidateAsync(permit.FkSourceTuksId.Value);

            var tuks = await tuksController.FinalizeAsync(permit.FkTuksId.Value);
            tuks.Number = permit.Number;
            tuks.PermitNumber = permit.PermitNumber;
            tuks.PermitDate = permit.PermitDate;

            var trans = layananService.GetTransactionModel(permit, PengoperasianTuksStatus.Finished);
            permit.LastStatus = PengoperasianTuksStatus.Finished;

            // MOVE SURAT IJIN FROM PRIVATE TO PUBLIC
            var document = permit.Documents.Where(e => e.Type == PengoperasianTuksDocumentType.SuratIjin).First();
            var sourcePath = Path.GetDirectoryName(Path.Combine(privateUploadPath, document.Upload.Url));
            var destinationPath = Path.GetDirectoryName(Path.Combine(publicUploadPath, document.Upload.Url));
            await storageService.MoveDirectoryAsync(sourcePath, destinationPath);

            // FINALIZE OSS
            var fileUrl = configuration["Host"] + "/api/v1/tuks/pengoperasian/download/private/" + document.Upload.Url;
            // TODO: FOR DEMO PURPOSES, PLEASE CONSIDER AFTER DEMO!!!
            _ = await layananOssService.SendLicenseAsync(permit, permit.FkCompanyId, null, fileUrl, false);

            dbContext.Add(trans);
            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            await mediator.Publish(new LayananApprovedEvent { Number = permit.Number, LayananType = layananType, Company = permit.Owner });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return permit.Id;
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    private async Task<long> UpdateAsync(PengoperasianTuks pengoperasian, PengoperasianTuks model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            if (pengoperasian.FkBeritaAcaraId != model.FkBeritaAcaraId)
            {
                if (pengoperasian.FkTuksId.HasValue)
                    await tuksController.RemoveAsync(pengoperasian.FkTuksId.Value);

                // CLONE Tuks FROM FEASIBLE Tuks
                var tuksQuery = (IQueryable<Tuks>)dbContext.Set<Tuks>();
                tuksQuery = tuksController.ApplyCompleteQuery(tuksQuery);
                var tuks = await tuksQuery
                    .AsNoTracking()
                    .FirstAsync(e => e.BeritaAcaraPengoperasian.Id == model.FkBeritaAcaraId);

                // CLONE Tuks DOCUMENTS
                foreach (var document in tuks.Documents)
                {
                    var uploadClone = await uploadController.CloneAsync(document.Upload);
                    document.FkUploadId = uploadClone.Id;
                }

                pengoperasian.FkSourceTuksId = tuks.Id;

                tuks.LayananType = LayananType.PengoperasianTuks;
                tuks.Status = TuksStatus.OnProgress;

                var tuksId = await tuksController.CreateAsync(tuks, false, true, true);
                pengoperasian.FkTuksId = tuksId;
                pengoperasian.FkBeritaAcaraId = model.FkBeritaAcaraId;
            }

            dbContext.Update(pengoperasian);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();
            return pengoperasian.Id;
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    private async Task<PaginatedResult<PengoperasianTuks>> GetAllByTaskAsync(List<string> evaluatorUserIds = null)
    {
        Queries["state"] = TaskState.Created;
        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        var processInstanceKeys = tasks.Select(e => long.Parse(e.ProcessInstanceKey)).ToList();

        var query = (IQueryable<PengoperasianTuks>)dbContext.Set<PengoperasianTuks>();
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

        return new PaginatedResult<PengoperasianTuks> { Entities = entities, Count = tasks.Count };
    }

    private async Task<(PengoperasianTuksDocument, PengoperasianTuksEsignLog)> GenerateDocumentAsync(PengoperasianTuks permit, Employee signer, string passphrase)
    {
        var request = mapper.Map<PengoperasianTuksGeneratePermitRequestDto>(permit);
        request.Signer = mapper.Map<ReportEmployeeDto>(signer);

        request.PreviousPermitNumber = permit.BeritaAcara.SourceTuks.PermitNumber;
        request.PreviousPermitDate = permit.BeritaAcara.SourceTuks.PermitDate;
        request.PreviousPermitLayananType = permit.BeritaAcara.SourceTuks.LayananType;

        using (var documentStream = await documentService.GeneratePengoperasianTuksPermitAsync(request, 11))
        {
            var fileName = "pengoperasian-tuks-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
            var signResponse = await documentService.SignAsync(documentStream, new SignDocumentRequestDto
            {
                Path = fileName,
                Nik = signer.Nik,
                Passphrase = passphrase
            });

            var esignLog = new PengoperasianTuksEsignLog
            {
                LogDate = DateTime.UtcNow,
                Signer = signer.Nik,
                Succeed = string.IsNullOrEmpty(signResponse.Error),
                Message = string.IsNullOrEmpty(signResponse.Error) ? signResponse.Message : signResponse.Error,
                FkEntityId = permit.Id
            };

            if (!string.IsNullOrWhiteSpace(signResponse.Error))
                throw new EsignException<PengoperasianTuksEsignLog>(esignLog);

            var content = Convert.FromBase64String(signResponse.Base64File);
            using (var ms = new MemoryStream(content))
            {
                uploadController.uploadPath = privateUploadPath;
                var upload = await uploadController.UploadFileAsync(ms, fileName, ms.Length, UploadType.Document);
                var document = new PengoperasianTuksDocument
                {
                    Type = PengoperasianTuksDocumentType.SuratIjin,
                    FkEntityId = permit.Id,
                    FkUploadId = upload.Id,
                };

                return (document, esignLog);
            }
        }
    }

    private async Task RejectAsync(PengoperasianTuks model)
    {
        var fullName = userResolverService.GetFullName();
        var nip = userResolverService.GetNip();

        await tuksController.RejectAsync(model.FkTuksId.Value);

        // REMOVE TTE DOCUMENTS
        var permitDocument = await dbContext.Set<PengoperasianTuksDocument>()
            .Include(e => e.Upload)
            .Where(e => e.FkEntityId == model.Id)
            .Where(e => e.Type == PengoperasianTuksDocumentType.SuratIjin)
            .FirstOrDefaultAsync();

        if (permitDocument != null)
        {
            var upload = permitDocument.Upload;
            dbContext.Remove(upload);
            dbContext.Remove(permitDocument);
            await dbContext.SaveChangesAsync();

            uploadController.uploadPath = privateUploadPath;
            await uploadController.RemoveFileAsync(upload);
        }

        _ = await layananOssService.SendLicenseStatusAsync(model, model.FkCompanyId, nip, fullName, OssLicenseStatus.Ditolak);

        var company = await dbContext.Set<Company>()
            .Where(e => e.Id == model.FkOwnerId)
            .Select(e => new Company { Email = e.Email, PhoneNumber = e.PhoneNumber })
            .AsNoTracking()
            .FirstAsync();

        await mediator.Publish(new LayananRejectedEvent { Number = model.Number, LayananType = layananType, Company = company });
    }

    private async Task ReviseAsync(PengoperasianTuks model)
    {
        var fullName = userResolverService.GetFullName();
        var nip = userResolverService.GetNip();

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

    private async Task<PengoperasianTuks> GetForValidationByIdAsync(long id)
    {
        return await dbContext.Set<PengoperasianTuks>()
            .Include(e => e.Evaluators)
            .Where(e => e.Id == id)
            .Select(e => new PengoperasianTuks
            {
                Id = e.Id,
                LastStatus = e.LastStatus,
                FkOwnerId = e.FkOwnerId,
                Evaluators = e.Evaluators.Select(ev => new PengoperasianTuksEvaluator
                {
                    FkEvaluatorId = ev.FkEvaluatorId,
                }).ToList()
            })
            .AsNoTracking()
            .FirstAsync();
    }

    protected override Task<IQueryable<PengoperasianTuks>> ApplyQueryAsync(IQueryable<PengoperasianTuks> query)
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
                || EF.Functions.ILike(e.Tuks.Region.Name, "%" + keywords + "%"));

        query = ApplyRoleFilter(query);

        query = query.AsNoTracking();

        return base.ApplyQueryAsync(query);
    }

    protected IQueryable<PengoperasianTuks> ApplyRoleFilter(IQueryable<PengoperasianTuks> query)
    {
        var nib = userResolverService.GetNib();
        var userId = userResolverService.GetNameIdentifier();
        var isAdmin = userResolverService.IsAdministrator();
        var isEvaluator = userResolverService.IsTuksPengoperasianEvaluator();

        if (!string.IsNullOrWhiteSpace(nib))
            query = query.Where(e => e.FkOwnerId == nib);
        else if (!isAdmin)
            query = query.Where(e => e.LastStatus != null);

        if (isEvaluator)
            query = query.Where(e => e.Evaluators.Any(ev => ev.FkEvaluatorId == userId));

        return query;
    }

    protected IQueryable<PengoperasianTuks> ApplyCompleteQuery(IQueryable<PengoperasianTuks> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Tuks).ThenInclude(e => e.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
            .Include(e => e.Tuks).ThenInclude(e => e.Terminal)
            .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
            .Include(e => e.Tuks).ThenInclude(e => e.NavigationDistrict)
            .Include(e => e.Tuks).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Tuks).ThenInclude(e => e.ProjectRegion).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Tuks).ThenInclude(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
            .Include(e => e.Tuks).ThenInclude(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
            .Include(e => e.Tuks).ThenInclude(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Type)
            .Include(e => e.Tuks).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Tuks).ThenInclude(e => e.TuksKblis).ThenInclude(e => e.Kbli)
            .Include(e => e.Tuks).ThenInclude(e => e.BreakWaterCoordinates);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<PengoperasianTuks> ApplyViewQuery(IQueryable<PengoperasianTuks> query)
    {
        query = query
            .Include(e => e.BeritaAcara).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<PengoperasianTuks> ApplyEditQuery(IQueryable<PengoperasianTuks> query)
    {
        query = query
            .Include(e => e.BeritaAcara)
            .Include(e => e.Documents)
            .Include(e => e.Tuks).ThenInclude(e => e.Documents)
            .Include(e => e.Tuks).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<PengoperasianTuks> ApplyListQuery(IQueryable<PengoperasianTuks> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Tuks).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<PengoperasianTuks> ApplyTaskListQuery(IQueryable<PengoperasianTuks> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<PengoperasianTuks> ApplyReportQuery(IQueryable<PengoperasianTuks> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Checklists)
            .Include(e => e.Evaluators)
            .Include(e => e.Tuks).ThenInclude(e => e.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
            .Include(e => e.Tuks).ThenInclude(e => e.Terminal)
            .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
            .Include(e => e.Tuks).ThenInclude(e => e.NavigationDistrict)
            .Include(e => e.Tuks).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Tuks).ThenInclude(e => e.ProjectRegion).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Tuks).ThenInclude(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
            .Include(e => e.Tuks).ThenInclude(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
            .Include(e => e.Tuks).ThenInclude(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Type)
            .Include(e => e.Tuks).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Tuks).ThenInclude(e => e.TuksKblis).ThenInclude(e => e.Kbli)
            .Include(e => e.Tuks).ThenInclude(e => e.BreakWaterCoordinates)
            .Include(e => e.BeritaAcara).ThenInclude(e => e.SourceTuks);

        query = query.AsSplitQuery();

        return query;
    }
}
