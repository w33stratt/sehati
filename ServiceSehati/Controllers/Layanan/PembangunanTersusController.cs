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
using Model.Layanan.TERSUS.Base;
using Model.Layanan.TERSUS.Pembangunan;
using Model.Layanan.TERSUS.Pembangunan.Dto;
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
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using Zeebe.Client.Api.Responses;

namespace ServiceSehati.Controllers;

// # tersus pb (controller)
[Produces("application/json")]
[Route("api/v1/tersus/pembangunan")]
[Authorize(Policy = "Bearer")]
public class PembangunanTersusController : CrudControllerAsync<PembangunanTersus, long>
{
    private const string publicUploadPath = "Assets/Tersus/Public";
    private const string privateUploadPath = "Assets/Tersus/Private";

    private readonly ILogger<PembangunanTersusController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly IConfiguration configuration;
    private readonly UserResolverService userResolverService;
    private readonly IDocumentService documentService;
    private readonly IJobService jobService;
    private readonly IMapper mapper;
    private readonly IMediator mediator;
    private readonly IStorageService storageService;

    private readonly TersusController tersusController;
    private readonly SehatiUploadController uploadController;

    private readonly LayananType layananType = LayananType.PembangunanTersus;
    private readonly ILayananService<PembangunanTersus, PembangunanTersusStatus, PembangunanTersusTransaction, PembangunanTersusNote> layananService;
    private readonly ILayananOssService<PembangunanTersus> layananOssService;
    private readonly ILayananEvaluatorService<PembangunanTersus, PembangunanTersusEvaluator, PembangunanTersusChecklist> layananEvaluatorService;
    private readonly ILayananPaymentService<PembangunanTersus, PembangunanTersusBilling> layananPaymentService;

    public PembangunanTersusController(
        SehatiDbContext dbContext,
        ILogger<PembangunanTersusController> logger,
        IAuthorizationService authorizationService,
        IConfiguration configuration,
        UserResolverService userResolverService,
        IDocumentService documentService,
        IJobService jobService,
        IMapper mapper,
        IMediator mediator,
        IStorageService storageService,
        TersusController tersusController,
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
        this.documentService = documentService;
        this.jobService = jobService;
        this.mapper = mapper;
        this.mediator = mediator;
        this.storageService = storageService;

        this.tersusController = tersusController;
        this.uploadController = uploadController;
        this.uploadController.uploadPath = publicUploadPath;

        layananService = layananServiceFactory.Create<
            PembangunanTersus,
            PembangunanTersusStatus,
            PembangunanTersusTransaction,
            PembangunanTersusNote
            >(layananType);
        layananOssService = layananOssServiceFactory.Create<PembangunanTersus>(layananType);
        layananEvaluatorService = layananEvaluatorServiceFactory.Create<PembangunanTersus, PembangunanTersusEvaluator, PembangunanTersusChecklist>(layananType);
        layananPaymentService = layananPaymentServiceFactory.Create<PembangunanTersus, PembangunanTersusBilling>(layananType);
    }

    [Authorize(Policy = SehatiPrivilege.ReadPembangunanTersus)]
    public override Task<IList<PembangunanTersus>> GetAllAsync()
    {
        return base.GetAllAsync();
    }

    [Authorize(Policy = SehatiPrivilege.ReadPembangunanTersus)]
    public override Task<PembangunanTersus> GetAsync(long id)
    {
        return base.GetAsync(id);
    }

    [Authorize(Policy = SehatiPrivilege.ReadPembangunanTersus)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    public override Task<long> PostAsync([FromBody] PembangunanTersus model)
    {
        throw new NotImplementedException();
    }

    public override async Task<long> PutAsync([FromBody] PembangunanTersus model)
    {
        var permit = await dbContext.Set<PembangunanTersus>()
            .Where(e => e.Id == model.Id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        // AUTHORIZE BERITA ACARA
        var beritaAcara = await dbContext.Set<BeritaAcaraPembangunanTersus>()
            .Where(e => e.Id == model.FkBeritaAcaraId)
            .Select(e => new BeritaAcaraPembangunanTersus { FkOwnerId = e.FkOwnerId })
            .FirstAsync();

        var beritaAcaraAuthorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageModelHasCompanyRequirement());
        if (!beritaAcaraAuthorizationResult.Succeeded)
            throw new ForbiddenException();

        var hasOngoingPermit = await dbContext.Set<PembangunanTersus>()
            .Where(e => e.FkBeritaAcaraId == model.FkBeritaAcaraId)
            .Where(e => e.Tersus.Status == TersusStatus.OnProgress || e.Tersus.Status == TersusStatus.Final)
            .Where(e => e.Id != model.Id)
            .AsNoTracking()
            .AnyAsync();

        if (hasOngoingPermit)
            throw new BadRequestException("Ada permohonan lain yang masih berjalan atau selesai dengan berita acara yang sama.");
        if (permit.LastStatus == PembangunanTersusStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == PembangunanTersusStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");
        if (permit.LastStatus != null && permit.LastStatus != PembangunanTersusStatus.Revised)
            throw new BadRequestException("Permohonan ini sudah diajukan.");

        var permitId = await UpdateAsync(permit, model);
        return permitId;
    }

    public override Task<long> DeleteAsync(long id)
    {
        throw new NotImplementedException();
    }

    [HttpGet("{id}/note")]
    public async Task<IList<PembangunanTersusNote>> GetAllNotesAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePembangunanTersusRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var nib = userResolverService.GetNib();
        return await layananService.GetAllNotesAsync(id, nib == null ? null : true);
    }

    [HttpPost("{id}/note")]
    public async Task<PembangunanTersusNote> CreateNoteAsync(long id, [FromBody] PembangunanTersusNote model)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePembangunanTersusInternalRequirement());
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
    [AllowAnonymous]
    public async Task<FileStreamResult> PreviewAsync(long id)
    {
        var permitQuery = (IQueryable<PembangunanTersus>)dbContext.Set<PembangunanTersus>();
        permitQuery = ApplyReportQuery(permitQuery);
        permitQuery = permitQuery.AsNoTracking();
        var permit = await permitQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePembangunanTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var request = mapper.Map<PembangunanTersusGeneratePermitRequestDto>(permit);
        var documentStream = await documentService.GeneratePembangunanTersusPermitAsync(request, 11);
        return new FileStreamResult(documentStream, "application/pdf");
    }

    [HttpGet("{id}/transaction/last")]
    public async Task<PembangunanTersusTransaction> GetLastTransactionAsync(long id)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManagePembangunanTersusRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var statuses = GetQueryStrings<int>("st");
        var transaction = await dbContext.Set<PembangunanTersusTransaction>()
            .Where(e => e.FkEntityId == id && statuses.Contains((int)e.Status))
            .OrderByDescending(e => e.Id)
            .AsNoTracking()
            .FirstOrDefaultAsync();

        return transaction;
    }

    [HttpPost("{id}/assign-evaluator")]
    [Authorize(Policy = SehatiRole.TersusKasi)]
    public async Task<IActionResult> AssignEvaluatorAsync(long id, [FromBody] AssignEvaluatorDto model)
    {
        if (model.EmployeeUserIds.Count == 0)
            throw new BadRequestException("Harap lengkapi evaluator.");

        await layananEvaluatorService.AssignEvaluatorAsync(id, model);
        var processInstanceKey = await dbContext.Set<PembangunanTersus>().Where(e => e.Id == id).Select(e => e.ProcessInstanceKey).FirstAsync();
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
    [Authorize(Policy = SehatiPrivilege.ReadPembangunanTersus)]
    public async Task<FileStreamResult> DownloadAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }

    [HttpGet("download/private/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    public async Task<FileStreamResult> DownloadPrivateAsync(string folder, string file)
    {
        return await DownloadAsync(folder, file);
    }

    [HttpGet("mock")]
    public async Task MockAsync()
    {
        var layananCode = await dbContext.Set<LayananCode>().FirstAsync(e => e.Type == LayananType.PembangunanTersus);
        var receiveNibData = await MockDataHelper.MockOssRequestAsync(layananCode);
        receiveNibData.Data.Nib = userResolverService.GetNib() ?? "9120309310613";
        await layananOssService.ReceiveNibAsync(receiveNibData);
    }

    [HttpGet("{id}/submit")]
    public async Task<long> SubmitAsync(long id)
    {
        var permit = await dbContext.Set<PembangunanTersus>()
            .Include(e => e.Owner)
            .Include(e => e.Tersus).ThenInclude(e => e.PortAuthority)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (permit.ProcessInstanceKey != null)
            throw new BadRequestException("Permohonan ini sudah diajukan.");
        if (permit.LastStatus == PembangunanTersusStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");
        if (permit.FkBeritaAcaraId == null)
            throw new BadRequestException("Anda belum memilih berita acara.");

        IProcessInstanceResponse response = null;

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            permit.Number = string.IsNullOrWhiteSpace(permit.Number)
                ? await layananService.GetNumberAsync(LayananType.PembangunanTersus, SehatiCommon.DirektoratKepelabuhananSatkerCode, false)
                : permit.Number;

            var variables = new Dictionary<string, object>
            {
                { "id", id },
                { "type", LayananType.PembangunanTersus },
                { "number", permit.Number },
                { "oss_license_id", permit.OssLicenseId },
                { "nib", permit.FkCompanyId },
            };

            response = await layananService.StartWorkflowInstance(SehatiBpmn.PembangunanTersus, JsonConvert.SerializeObject(variables));

            permit.PermitNumber = null;
            permit.SubmissionDate = DateTime.UtcNow;
            permit.ProcessInstanceKey = response.ProcessInstanceKey;
            permit.ProcessInstanceVersion = response.Version;
            permit.LastStatus = PembangunanTersusStatus.Submitted;

            // ASSIGN EVALUATOR
            var evaluator = await dbContext.Set<PembangunanTersusEvaluator>()
                .Include(e => e.Evaluator).ThenInclude(e => e.Employee)
                .Where(e => e.FkEntityId == id)
                .FirstOrDefaultAsync();

            SehatiUser evaluatorUser = evaluator?.Evaluator;
            if (evaluator == null)
            {
                evaluatorUser = await layananEvaluatorService.GetLeastTaskedEvaluatorAsync(SehatiRole.TersusPembangunanEvaluator, 14);
                if (evaluatorUser == null)
                    throw new BadRequestException("Tidak ada evaluator aktif.");
                evaluator = new PembangunanTersusEvaluator { FkEntityId = permit.Id, FkEvaluatorId = evaluatorUser.Id };
                await layananService.UpdateVariablesAsync(permit.ProcessInstanceKey.Value, JsonConvert.SerializeObject(new { evaluator_user_ids = new List<string> { evaluatorUser.Id } }));
                dbContext.Add(evaluator);
            }

            var trans = layananService.GetTransactionModel(permit, PembangunanTersusStatus.Submitted);

            dbContext.Add(trans);
            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            _ = layananOssService.SendLicenseStatusAsync(permit, permit.FkCompanyId, evaluatorUser.Employee.Nip, evaluatorUser.Employee.Name, OssLicenseStatus.Submit);
            await mediator.Publish(new LayananSubmittedEvent { Number = permit.Number, LayananType = layananType, Company = permit.Owner });
            await mediator.Publish(new TersusTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PembangunanTersusStatus.ApprovedByEvaluator });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, LayananType = layananType, ApplicantId = permit.FkOwnerId, Status = ((int)PembangunanTersusStatus.Submitted).ToString() });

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
    public async Task<List<PembangunanTersusChecklist>> GetAllChecklistsAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePembangunanTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        return await layananEvaluatorService.GetAllChecklistsAsync(id);
    }

    [HttpPost("{id}/checklist")]
    public async Task<IActionResult> UpdateChecklistsAsync(long id, [FromBody] List<PembangunanTersusChecklist> checklists)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePembangunanTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await layananEvaluatorService.UpdateChecklistsAsync(id, layananType, checklists);

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/expired-months")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<IActionResult> UpdateExpiredMonthsAsync(long id, [FromBody] int? permitExpiredMonths)
    {
        var permit = await dbContext.Set<PembangunanTersus>().FirstAsync(e => e.Id == id);
        if (permitExpiredMonths.HasValue)
        {
            permit.PermitExpiredMonths = permitExpiredMonths.Value;
            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
        }
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/additional-provisions")]
    [Authorize(Policy = SehatiRole.TersusPembangunanEvaluator)]
    public async Task<IActionResult> UpdateAdditionalProvisionsAsync(long id, [FromBody] List<string> additionalProvisions)
    {
        var permitForValidation = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permitForValidation, new ManagePembangunanTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var permit = await dbContext.Set<PembangunanTersus>().FirstAsync(e => e.Id == id);
        permit.AdditionalProvisions = additionalProvisions;
        dbContext.Update(permit);
        await dbContext.SaveChangesAsync();
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpGet("task/evaluator/approval")]
    [Authorize(Policy = SehatiRole.TersusPembangunanEvaluator)]
    public async Task<PaginatedResult<PembangunanTersus>> GetAllEvaluatorApprovalTasksAsync()
    {
        var isAdmin = userResolverService.IsAdministrator();
        var userId = userResolverService.GetNameIdentifier();
        List<string> evaluatorUserIds = isAdmin ? null : [userId];

        Queries["taskDefinitionId"] = PembangunanTersusTask.EvaluatorApproval;
        var result = await GetAllByTaskAsync(evaluatorUserIds);
        return result;
    }

    [HttpGet("task/coordinator/approval")]
    [Authorize(Policy = SehatiRole.TersusKasi)]
    public async Task<PaginatedResult<PembangunanTersus>> GetAllCoordinatorApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PembangunanTersusTask.CoordinatorApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kasubdit/approval")]
    [Authorize(Policy = SehatiRole.TersusKasubdit)]
    public async Task<PaginatedResult<PembangunanTersus>> GetAllKasubditApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PembangunanTersusTask.KasubditApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/direktur/approval")]
    [Authorize(Policy = SehatiRole.TersusDirektur)]
    public async Task<PaginatedResult<PembangunanTersus>> GetAllDirekturApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PembangunanTersusTask.DirekturApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kabag-hukum/approval")]
    [Authorize(Policy = SehatiRole.KabagHukumHubla)]
    public async Task<PaginatedResult<PembangunanTersus>> GetAllKabagHukumApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PembangunanTersusTask.KabagHukumApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/dirjen/approval")]
    [Authorize(Policy = SehatiRole.DirjenHubla)]
    public async Task<PaginatedResult<PembangunanTersus>> GetAllDirjenApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PembangunanTersusTask.DirjenApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpPost("{id}/evaluator/approve")]
    [Authorize(Policy = SehatiRole.TersusPembangunanEvaluator)]
    public async Task<IActionResult> ApproveEvaluatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<PembangunanTersus>()
            .Include(e => e.Evaluators)
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePembangunanTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PembangunanTersusStatus.ApprovedByEvaluator;

            var transactions = await dbContext.Set<PembangunanTersusTransaction>()
                .Where(e => e.FkEntityId == id && e.ProcessInstanceKey == permit.ProcessInstanceKey)
                .OrderByDescending(e => e.Id)
                .AsNoTracking()
                .ToListAsync();

            string revision;
            PembangunanTersusStatus nextStatus;
            var firstTransactionAfterSubmission = transactions.FirstOrDefault(e => e.Status != PembangunanTersusStatus.Submitted);
            switch (firstTransactionAfterSubmission?.Status)
            {
                case PembangunanTersusStatus.ReturnedByKasubdit:
                    revision = SehatiRole.TersusKasubdit;
                    nextStatus = PembangunanTersusStatus.ApprovedByKasubdit;
                    break;
                case PembangunanTersusStatus.ReturnedByDirektur:
                    revision = SehatiRole.TersusDirektur;
                    nextStatus = PembangunanTersusStatus.ApprovedByDirektur;
                    break;
                case PembangunanTersusStatus.ReturnedByKabagHukum:
                    revision = SehatiRole.KabagHukumHubla;
                    nextStatus = PembangunanTersusStatus.ApprovedByKabagHukum;
                    break;
                default:
                    revision = "None";
                    nextStatus = PembangunanTersusStatus.ApprovedByCoordinator;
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

            await mediator.Publish(new TersusTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)nextStatus, ApprovalStatus = model.Status });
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
    [Authorize(Policy = SehatiRole.TersusKasi)]
    public async Task<IActionResult> ApproveCoordinatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permit = await dbContext.Set<PembangunanTersus>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PembangunanTersusStatus.ApprovedByCoordinator;
            var returnStatus = PembangunanTersusStatus.ReturnedByCoordinator;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_coordinator", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new TersusTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PembangunanTersusStatus.ApprovedByKasubdit, ApprovalStatus = model.Status });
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
    [Authorize(Policy = SehatiRole.TersusKasubdit)]
    public async Task<IActionResult> ApproveKasubditAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permit = await dbContext.Set<PembangunanTersus>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PembangunanTersusStatus.ApprovedByKasubdit;
            var returnStatus = PembangunanTersusStatus.ReturnedByKasubdit;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_kasubdit", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new TersusTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PembangunanTersusStatus.ApprovedByDirektur, ApprovalStatus = model.Status });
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
    [Authorize(Policy = SehatiRole.TersusDirektur)]
    public async Task<IActionResult> ApproveDirekturAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permit = await dbContext.Set<PembangunanTersus>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PembangunanTersusStatus.ApprovedByDirektur;
            var returnStatus = PembangunanTersusStatus.ReturnedByDirektur;

            var isRevision = await dbContext.Set<PembangunanTersusTransaction>()
                .Where(e => e.Status == PembangunanTersusStatus.ReturnedByDirjen)
                .Where(e => e.FkEntityId == id && e.ProcessInstanceKey == permit.ProcessInstanceKey)
                .AnyAsync();

            List<VariableInputDto> variables = [
                new() { Name = "is_approved_direktur", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) },
                new() { Name = "is_revision_dirjen", Value = JsonConvert.SerializeObject(isRevision) },
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new TersusTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PembangunanTersusStatus.ApprovedByKabagHukum, ApprovalStatus = model.Status });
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

        var permit = await dbContext.Set<PembangunanTersus>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PembangunanTersusStatus.ApprovedByKabagHukum;
            var returnStatus = PembangunanTersusStatus.ReturnedByKabagHukum;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_kabag_hukum", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new TersusTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PembangunanTersusStatus.ApprovedByDirjen, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # sign
    [HttpPost("{id}/approve")]
    [Authorize(Policy = SehatiRole.DirjenHubla)]
    public async Task<IActionResult> ApproveAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permitQuery = (IQueryable<PembangunanTersus>)dbContext.Set<PembangunanTersus>();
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
                var documentExpiredDates = permit.Tersus.Documents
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
            var defaultStatus = PembangunanTersusStatus.ApprovedByDirjen;
            var returnStatus = PembangunanTersusStatus.ReturnedByDirjen;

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

            await mediator.Publish(new TersusTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PembangunanTersusStatus.InvoiceGenerated, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (EsignException<PembangunanTersusEsignLog> ex)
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

        var permit = await dbContext.Set<PembangunanTersus>()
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

                var billing = new PembangunanTersusBilling
                {
                    FkBillingId = simponiBilling.Id,
                    FkEntityId = permit.Id
                };

                var trans = layananService.GetTransactionModel(permit, PembangunanTersusStatus.BillingGenerated);
                permit.LastStatus = PembangunanTersusStatus.BillingGenerated;

                dbContext.Add(trans);
                dbContext.Add(billing);
                dbContext.Update(permit);
                await dbContext.SaveChangesAsync();

                await jobService.CheckBillingStatusWithRetryAsync(new CheckBillingStatusJobDto
                {
                    LayananType = LayananType.PembangunanTersus,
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

    [HttpPost("{id}/billing/status")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<IActionResult> UpdateBillingStatusAsync(long id, [FromBody] UpdateBillingStatusDto model)
    {
        using (var transaction = await dbContext.Database.BeginTransactionAsync())
        {
            try
            {
                await layananPaymentService.UpdateBillingStatusAsync(model.Response);
                await layananService.SendMessageAsync(PembangunanTersusTask.PaidMessage, id.ToString(),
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
    public async Task<IActionResult> RenewBillingAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var unpaidAutomaticBillings = await dbContext.Set<PembangunanTersusBilling>()
            .Include(e => e.Billing)
            .Where(e => e.FkEntityId == id)
            .Where(e => e.Billing.IsManual == false && e.Billing.PaidDate == null && e.Billing.JobCancellationDate == null)
            .AsNoTracking()
            .ToListAsync();

        var isManual = GetQueryString<bool?>("isManual");
        if (isManual.HasValue && isManual.Value)
        {
            if (unpaidAutomaticBillings.Count >= 2)
            {
                await layananService.SendMessageAsync(PembangunanTersusTask.PaidMessage, id.ToString(),
                    JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = true })
                );
            }
            else
            {
                throw new BadRequestException("Minimal 2 tagihan otomatis yang belum dibayar.");
            }
        }
        else
        {
            if (unpaidAutomaticBillings.Count < 2)
                await layananService.SendMessageAsync(PembangunanTersusTask.PaidMessage, id.ToString(),
                    JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = false })
                );
        }

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpGet("{id}/invoice/generate")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<long> GenerateInvoiceAsync(long id)
    {
        var permit = await dbContext.Set<PembangunanTersus>()
            .Include(e => e.Owner).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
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
            var trans = layananService.GetTransactionModel(permit, PembangunanTersusStatus.InvoiceGenerated);
            permit.LastStatus = PembangunanTersusStatus.InvoiceGenerated;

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

    [HttpGet("{id}/receipt/generate")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<long> GenerateReceiptAsync(long id)
    {
        var permit = await dbContext.Set<PembangunanTersus>()
            .Include(e => e.Owner).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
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

            var permitDocument = permit.Documents.First(e => e.Type == PembangunanTersusDocumentType.SuratIjin);
            var fileUrl = configuration["Host"] + "/api/v1/tersus/pembangunan/download/private/" + permitDocument.Upload.Url;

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

    private async Task<long> UpdateAsync(PembangunanTersus pembangunan, PembangunanTersus model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            if (pembangunan.FkBeritaAcaraId != model.FkBeritaAcaraId)
            {
                if (pembangunan.FkTersusId.HasValue)
                    await tersusController.RemoveAsync(pembangunan.FkTersusId.Value);

                // CLONE TERSUS FROM FEASIBLE TERSUS
                var tersusQuery = (IQueryable<Tersus>)dbContext.Set<Tersus>();
                tersusQuery = tersusController.ApplyCompleteQuery(tersusQuery);
                var tersus = await tersusQuery
                    .AsNoTracking()
                    .FirstAsync(e => e.BeritaAcaraPembangunan.Id == model.FkBeritaAcaraId);

                // CLONE TERSUS DOCUMENTS
                foreach (var document in tersus.Documents)
                {
                    var uploadClone = await uploadController.CloneAsync(document.Upload);
                    document.FkUploadId = uploadClone.Id;
                }

                pembangunan.FkSourceTersusId = tersus.Id;

                tersus.LayananType = LayananType.PembangunanTersus;
                tersus.Status = TersusStatus.OnProgress;

                var tersusId = await tersusController.CreateAsync(tersus, false, true, true);
                pembangunan.FkTersusId = tersusId;
                pembangunan.FkBeritaAcaraId = model.FkBeritaAcaraId;
            }

            dbContext.Update(pembangunan);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();
            return pembangunan.Id;
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    private async Task<PaginatedResult<PembangunanTersus>> GetAllByTaskAsync(List<string> evaluatorUserIds = null)
    {
        Queries["state"] = TaskState.Created;
        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        var processInstanceKeys = tasks.Select(e => long.Parse(e.ProcessInstanceKey)).ToList();

        var query = (IQueryable<PembangunanTersus>)dbContext.Set<PembangunanTersus>();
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

        return new PaginatedResult<PembangunanTersus> { Entities = entities, Count = tasks.Count };
    }

    private async Task<PembangunanTersusDocument> GenerateInvoiceDocumentAsync(PembangunanTersus permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportInvoiceDto
        {
            PermitNumber = permit.Number,
            LayananType = LayananType.PembangunanTersus,
            Company = permit.Owner,
            Payment = permit.Payment,
            Billing = billing
        };

        using var documentStream = await documentService.GeneratePembangunanTersusInvoiceAsync(request, 11);
        var fileName = "pembangunan-tersus-invoice-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new PembangunanTersusDocument
        {
            Type = PembangunanTersusDocumentType.Invoice,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task<PembangunanTersusDocument> GenerateReceiptDocumentAsync(PembangunanTersus permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportReceiptDto
        {
            Number = permit.Number,
            LayananType = LayananType.PembangunanTersus,
            Company = permit.Owner,
            Payment = permit.Payment,
            Billing = billing
        };

        using var documentStream = await documentService.GeneratePembangunanTersusReceiptAsync(request, 11);
        var fileName = "pembangunan-tersus-receipt-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new PembangunanTersusDocument
        {
            Type = PembangunanTersusDocumentType.Receipt,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task<(PembangunanTersusDocument, PembangunanTersusEsignLog)> GenerateDocumentAsync(PembangunanTersus permit, Employee signer, string passphrase)
    {
        var request = mapper.Map<PembangunanTersusGeneratePermitRequestDto>(permit);
        request.Signer = mapper.Map<ReportEmployeeDto>(signer);

        using (var documentStream = await documentService.GeneratePembangunanTersusPermitAsync(request, 11))
        {
            var fileName = "pembangunan-tersus-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
            var signResponse = await documentService.SignAsync(documentStream, new SignDocumentRequestDto
            {
                Path = fileName,
                Nik = signer.Nik,
                Passphrase = passphrase
            });

            var esignLog = new PembangunanTersusEsignLog
            {
                LogDate = DateTime.UtcNow,
                Signer = signer.Nik,
                Succeed = string.IsNullOrEmpty(signResponse.Error),
                Message = string.IsNullOrEmpty(signResponse.Error) ? signResponse.Message : signResponse.Error,
                FkEntityId = permit.Id
            };

            if (!string.IsNullOrWhiteSpace(signResponse.Error))
                throw new EsignException<PembangunanTersusEsignLog>(esignLog);

            var content = Convert.FromBase64String(signResponse.Base64File);
            using (var ms = new MemoryStream(content))
            {
                uploadController.uploadPath = privateUploadPath;
                var upload = await uploadController.UploadFileAsync(ms, fileName, ms.Length, UploadType.Document);
                var document = new PembangunanTersusDocument
                {
                    Type = PembangunanTersusDocumentType.SuratIjin,
                    FkEntityId = permit.Id,
                    FkUploadId = upload.Id,
                };

                return (document, esignLog);
            }
        }
    }

    private async Task FinalizePermitAsync(PembangunanTersus permit)
    {
        await tersusController.InvalidateAsync(permit.FkSourceTersusId.Value);

        var tersus = await tersusController.FinalizeAsync(permit.FkTersusId.Value);
        tersus.Number = permit.Number;
        tersus.PermitNumber = permit.PermitNumber;
        tersus.PermitDate = permit.PermitDate;

        var trans = layananService.GetTransactionModel(permit, PembangunanTersusStatus.Finished);
        permit.LastStatus = PembangunanTersusStatus.Finished;

        // MOVE SURAT IJIN FROM PRIVATE TO PUBLIC
        var document = permit.Documents.Where(e => e.Type == PembangunanTersusDocumentType.SuratIjin).First();
        var sourcePath = Path.GetDirectoryName(Path.Combine(privateUploadPath, document.Upload.Url));
        var destinationPath = Path.GetDirectoryName(Path.Combine(publicUploadPath, document.Upload.Url));
        await storageService.MoveDirectoryAsync(sourcePath, destinationPath);

        dbContext.Add(trans);
        dbContext.Update(permit);
    }

    private async Task RejectAsync(PembangunanTersus model)
    {
        var fullName = userResolverService.GetFullName();
        var nip = userResolverService.GetNip();

        await CancelAllBillingJobAsync(model);
        await tersusController.RejectAsync(model.FkTersusId.Value);

        // REMOVE TTE DOCUMENTS
        var permitDocument = await dbContext.Set<PembangunanTersusDocument>()
            .Include(e => e.Upload)
            .Where(e => e.FkEntityId == model.Id)
            .Where(e => e.Type == PembangunanTersusDocumentType.SuratIjin)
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

    private async Task ReviseAsync(PembangunanTersus model)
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

    private async Task CancelAllBillingJobAsync(PembangunanTersus permit)
    {
        var toBeJobCancelledBillings = await dbContext.Set<PembangunanTersusBilling>()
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

    private async Task<PembangunanTersus> GetForValidationByIdAsync(long id)
    {
        return await dbContext.Set<PembangunanTersus>()
            .Include(e => e.Evaluators)
            .Where(e => e.Id == id)
            .Select(e => new PembangunanTersus
            {
                Id = e.Id,
                Number = e.Number,
                LastStatus = e.LastStatus,
                FkOwnerId = e.FkOwnerId,
                Evaluators = e.Evaluators.Select(ev => new PembangunanTersusEvaluator
                {
                    FkEvaluatorId = ev.FkEvaluatorId,
                }).ToList()
            })
            .AsNoTracking()
            .FirstAsync();
    }

    protected override Task<IQueryable<PembangunanTersus>> ApplyQueryAsync(IQueryable<PembangunanTersus> query)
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
                || EF.Functions.ILike(e.Tersus.Region.Name, "%" + keywords + "%"));

        query = ApplyRoleFilter(query);

        query = query.AsNoTracking();

        return base.ApplyQueryAsync(query);
    }

    protected IQueryable<PembangunanTersus> ApplyRoleFilter(IQueryable<PembangunanTersus> query)
    {
        var nib = userResolverService.GetNib();
        var userId = userResolverService.GetNameIdentifier();
        var isAdmin = userResolverService.IsAdministrator();
        var isEvaluator = userResolverService.IsTersusPembangunanEvaluator();

        if (!string.IsNullOrWhiteSpace(nib))
            query = query.Where(e => e.FkOwnerId == nib);
        else if (!isAdmin)
            query = query.Where(e => e.LastStatus != null);

        if (isEvaluator)
            query = query.Where(e => e.Evaluators.Any(ev => ev.FkEvaluatorId == userId));

        return query;
    }

    protected IQueryable<PembangunanTersus> ApplyCompleteQuery(IQueryable<PembangunanTersus> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Tersus).ThenInclude(e => e.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
            .Include(e => e.Tersus).ThenInclude(e => e.Terminal)
            .Include(e => e.Tersus).ThenInclude(e => e.PortAuthority)
            .Include(e => e.Tersus).ThenInclude(e => e.NavigationDistrict)
            .Include(e => e.Tersus).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Tersus).ThenInclude(e => e.ProjectRegion).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Tersus).ThenInclude(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
            .Include(e => e.Tersus).ThenInclude(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
            .Include(e => e.Tersus).ThenInclude(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Type)
            .Include(e => e.Tersus).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Tersus).ThenInclude(e => e.TersusKblis).ThenInclude(e => e.Kbli)
            .Include(e => e.Tersus).ThenInclude(e => e.LandWorkAreas)
            .Include(e => e.Tersus).ThenInclude(e => e.WaterWorkAreas)
            .Include(e => e.Tersus).ThenInclude(e => e.PortInterestAreas)
            .Include(e => e.Tersus).ThenInclude(e => e.BreakWaterCoordinates);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<PembangunanTersus> ApplyViewQuery(IQueryable<PembangunanTersus> query)
    {
        query = query
            .Include(e => e.BeritaAcara).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<PembangunanTersus> ApplyEditQuery(IQueryable<PembangunanTersus> query)
    {
        query = query
            .Include(e => e.BeritaAcara)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Tersus).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Tersus).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<PembangunanTersus> ApplyListQuery(IQueryable<PembangunanTersus> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Billings).ThenInclude(e => e.Billing)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Tersus).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<PembangunanTersus> ApplyTaskListQuery(IQueryable<PembangunanTersus> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<PembangunanTersus> ApplyReportQuery(IQueryable<PembangunanTersus> query)
    {
        query = query
           .Include(e => e.Documents).ThenInclude(e => e.Upload)
           .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
           .Include(e => e.Checklists)
           .Include(e => e.Evaluators)
           .Include(e => e.Tersus).ThenInclude(e => e.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
           .Include(e => e.Tersus).ThenInclude(e => e.Terminal)
           .Include(e => e.Tersus).ThenInclude(e => e.PortAuthority)
           .Include(e => e.Tersus).ThenInclude(e => e.NavigationDistrict)
           .Include(e => e.Tersus).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
           .Include(e => e.Tersus).ThenInclude(e => e.ProjectRegion).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
           .Include(e => e.Tersus).ThenInclude(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
           .Include(e => e.Tersus).ThenInclude(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
           .Include(e => e.Tersus).ThenInclude(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Type)
           .Include(e => e.Tersus).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
           .Include(e => e.Tersus).ThenInclude(e => e.TersusKblis).ThenInclude(e => e.Kbli)
           .Include(e => e.Tersus).ThenInclude(e => e.LandWorkAreas)
           .Include(e => e.Tersus).ThenInclude(e => e.WaterWorkAreas)
           .Include(e => e.Tersus).ThenInclude(e => e.PortInterestAreas)
           .Include(e => e.Tersus).ThenInclude(e => e.BreakWaterCoordinates)
           .Include(e => e.BeritaAcara);

        query = query.AsSplitQuery();

        return query;
    }
}
