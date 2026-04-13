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
using Model.Layanan.TERSUS.Penyesuaian;
using Model.Layanan.TERSUS.Penyesuaian.Dto;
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

[Produces("application/json")]
[Route("api/v1/tersus/penyesuaian")]
[Authorize(Policy = "Bearer")]
public class PenyesuaianTersusController : CrudControllerAsync<PenyesuaianTersus, long>
{
    private const string publicUploadPath = "Assets/Tersus/Public";
    private const string privateUploadPath = "Assets/Tersus/Private";

    private readonly ILogger<PenyesuaianTersusController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly IConfiguration configuration;
    private readonly UserResolverService userResolverService;
    private readonly IDocumentService documentService;
    private readonly IJobService jobService;
    private readonly IMapper mapper;
    private readonly IMediator mediator;
    private readonly IStorageService storageService;

    private readonly TersusController tersusController;
    private readonly TuksController tuksController;
    private readonly SehatiUploadController uploadController;
    private readonly CompanyController companyController;

    private readonly LayananType layananType = LayananType.PenyesuaianTersus;
    private readonly ILayananService<PenyesuaianTersus, PenyesuaianTersusStatus, PenyesuaianTersusTransaction, PenyesuaianTersusNote> layananService;
    private readonly ILayananOssService<PenyesuaianTersus> layananOssService;
    private readonly ILayananEvaluatorService<PenyesuaianTersus, PenyesuaianTersusEvaluator, PenyesuaianTersusChecklist> layananEvaluatorService;
    private readonly ILayananPaymentService<PenyesuaianTersus, PenyesuaianTersusBilling> layananPaymentService;

    public PenyesuaianTersusController(
        SehatiDbContext dbContext,
        ILogger<PenyesuaianTersusController> logger,
        IAuthorizationService authorizationService,
        IConfiguration configuration,
        UserResolverService userResolverService,
        IDocumentService documentService,
        IJobService jobService,
        IMapper mapper,
        IMediator mediator,
        IStorageService storageService,
        TersusController tersusController,
        TuksController tuksController,
        SehatiUploadController uploadController,
        CompanyController companyController,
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
        this.tuksController = tuksController;
        this.uploadController = uploadController;
        this.uploadController.uploadPath = publicUploadPath;
        this.companyController = companyController;

        layananService = layananServiceFactory.Create<
            PenyesuaianTersus,
            PenyesuaianTersusStatus,
            PenyesuaianTersusTransaction,
            PenyesuaianTersusNote
            >(layananType);
        layananOssService = layananOssServiceFactory.Create<PenyesuaianTersus>(layananType);
        layananEvaluatorService = layananEvaluatorServiceFactory.Create<PenyesuaianTersus, PenyesuaianTersusEvaluator, PenyesuaianTersusChecklist>(layananType);
        layananPaymentService = layananPaymentServiceFactory.Create<PenyesuaianTersus, PenyesuaianTersusBilling>(layananType);
    }

    [Authorize(Policy = SehatiPrivilege.ReadPenyesuaianTersus)]
    public override Task<IList<PenyesuaianTersus>> GetAllAsync()
    {
        return base.GetAllAsync();
    }

    [Authorize(Policy = SehatiPrivilege.ReadPenyesuaianTersus)]
    public override Task<PenyesuaianTersus> GetAsync(long id)
    {
        return base.GetAsync(id);
    }

    [Authorize(Policy = SehatiPrivilege.ReadPenyesuaianTersus)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    public override Task<long> PostAsync([FromBody] PenyesuaianTersus model)
    {
        throw new NotImplementedException();
    }

    public override async Task<long> PutAsync([FromBody] PenyesuaianTersus model)
    {
        var permit = await dbContext.Set<PenyesuaianTersus>()
            .Where(e => e.Id == model.Id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        // AUTHORIZE BERITA ACARA
        var beritaAcara = await dbContext.Set<BeritaAcaraPenyesuaianTersus>()
            .Where(e => e.Id == model.FkBeritaAcaraId)
            .Select(e => new BeritaAcaraPenyesuaianTersus { FkOwnerId = e.FkOwnerId })
            .FirstAsync();

        var beritaAcaraAuthorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageModelHasCompanyRequirement());
        if (!beritaAcaraAuthorizationResult.Succeeded)
            throw new ForbiddenException();

        var hasOngoingPermit = await dbContext.Set<PenyesuaianTersus>()
            .Where(e => e.FkBeritaAcaraId == model.FkBeritaAcaraId)
            .Where(e => e.Tersus.Status == TersusStatus.OnProgress || e.Tersus.Status == TersusStatus.Final)
            .Where(e => e.Id != model.Id)
            .AsNoTracking()
            .AnyAsync();

        if (hasOngoingPermit)
            throw new BadRequestException("Ada permohonan lain yang masih berjalan atau selesai dengan berita acara yang sama.");
        if (permit.LastStatus == PenyesuaianTersusStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == PenyesuaianTersusStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        var permitId = await UpdateAsync(permit, model);
        return permitId;
    }

    public override Task<long> DeleteAsync(long id)
    {
        throw new NotImplementedException();
    }

    [HttpGet("{id}/note")]
    public async Task<IList<PenyesuaianTersusNote>> GetAllNotesAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePenyesuaianTersusRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var nib = userResolverService.GetNib();
        return await layananService.GetAllNotesAsync(id, nib == null ? null : true);
    }

    [HttpPost("{id}/note")]
    public async Task<PenyesuaianTersusNote> CreateNoteAsync(long id, [FromBody] PenyesuaianTersusNote model)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePenyesuaianTersusInternalRequirement());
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
        var permitQuery = (IQueryable<PenyesuaianTersus>)dbContext.Set<PenyesuaianTersus>();
        permitQuery = ApplyReportQuery(permitQuery);
        permitQuery = permitQuery.AsNoTracking();
        var permit = await permitQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePenyesuaianTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var request = mapper.Map<PenyesuaianTersusGeneratePermitRequestDto>(permit);
        var documentStream = await documentService.GeneratePenyesuaianTersusPermitAsync(request, 11);
        return new FileStreamResult(documentStream, "application/pdf");
    }

    [HttpGet("{id}/transaction/last")]
    public async Task<PenyesuaianTersusTransaction> GetLastTransactionAsync(long id)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManagePenyesuaianTersusRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var statuses = GetQueryStrings<int>("st");
        var transaction = await dbContext.Set<PenyesuaianTersusTransaction>()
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
        var processInstanceKey = await dbContext.Set<PenyesuaianTersus>().Where(e => e.Id == id).Select(e => e.ProcessInstanceKey).FirstAsync();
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
    [Authorize(Policy = SehatiPrivilege.ReadPenyesuaianTersus)]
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
        var layananCode = await dbContext.Set<LayananCode>().FirstAsync(e => e.Type == LayananType.PenyesuaianTersus);
        var receiveNibData = await MockDataHelper.MockOssRequestAsync(layananCode);
        receiveNibData.Data.Nib = userResolverService.GetNib() ?? "9120309310613";
        await layananOssService.ReceiveNibAsync(receiveNibData);
    }

    [HttpGet("{id}/submit")]
    public async Task<long> SubmitAsync(long id)
    {
        var permit = await dbContext.Set<PenyesuaianTersus>()
            .Include(e => e.Tersus).ThenInclude(e => e.PortAuthority)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (permit.ProcessInstanceKey != null)
            throw new BadRequestException("Permohonan ini sudah diajukan.");
        if (permit.LastStatus == PenyesuaianTersusStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");
        if (permit.FkBeritaAcaraId == null)
            throw new BadRequestException("Anda belum memilih berita acara.");

        IProcessInstanceResponse response = null;

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            permit.Number = string.IsNullOrWhiteSpace(permit.Number)
                ? await layananService.GetNumberAsync(LayananType.PenyesuaianTersus, SehatiCommon.DirektoratKepelabuhananSatkerCode, false)
                : permit.Number;

            var variables = new Dictionary<string, object>
            {
                { "id", id },
                { "type", LayananType.PenyesuaianTersus },
                { "number", permit.Number },
                { "oss_license_id", permit.OssLicenseId },
                { "nib", permit.FkCompanyId }
            };

            response = await layananService.StartWorkflowInstance(SehatiBpmn.PenyesuaianTersus, JsonConvert.SerializeObject(variables));

            permit.PermitNumber = null;
            permit.SubmissionDate = DateTime.UtcNow;
            permit.ProcessInstanceKey = response.ProcessInstanceKey;
            permit.ProcessInstanceVersion = response.Version;
            permit.LastStatus = PenyesuaianTersusStatus.Submitted;

            // ASSIGN EVALUATOR
            var evaluator = await dbContext.Set<PenyesuaianTersusEvaluator>()
                .Include(e => e.Evaluator).ThenInclude(e => e.Employee)
                .Where(e => e.FkEntityId == id)
                .FirstOrDefaultAsync();

            SehatiUser evaluatorUser = evaluator?.Evaluator;
            if (evaluator == null)
            {
                evaluatorUser = await layananEvaluatorService.GetLeastTaskedEvaluatorAsync(SehatiRole.TersusPenyesuaianEvaluator, 14);
                if (evaluatorUser == null)
                    throw new BadRequestException("Tidak ada evaluator aktif.");
                evaluator = new PenyesuaianTersusEvaluator { FkEntityId = permit.Id, FkEvaluatorId = evaluatorUser.Id };
                await layananService.UpdateVariablesAsync(permit.ProcessInstanceKey.Value, JsonConvert.SerializeObject(new { evaluator_user_ids = new List<string> { evaluatorUser.Id } }));
                dbContext.Add(evaluator);
            }

            var trans = layananService.GetTransactionModel(permit, PenyesuaianTersusStatus.Submitted);
            dbContext.Add(trans);

            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            _ = layananOssService.SendLicenseStatusAsync(permit, permit.FkCompanyId, evaluatorUser.Employee.Nip, evaluatorUser.Employee.Name, OssLicenseStatus.Submit);
            await mediator.Publish(new LayananSubmittedEvent { Number = permit.Number, LayananType = layananType, Company = permit.Owner });
            await mediator.Publish(new TersusTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PenyesuaianTersusStatus.ApprovedByEvaluator });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, LayananType = layananType, ApplicantId = permit.FkOwnerId, Status = ((int)PenyesuaianTersusStatus.Submitted).ToString() });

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
    [Authorize(Policy = SehatiPrivilege.ReadPenyesuaianTersus)]
    public async Task<List<PenyesuaianTersusChecklist>> GetAllChecklistsAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePenyesuaianTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        return await layananEvaluatorService.GetAllChecklistsAsync(id);
    }

    [HttpPost("{id}/checklist")]
    public async Task<IActionResult> UpdateChecklistsAsync(long id, [FromBody] List<PenyesuaianTersusChecklist> checklists)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePenyesuaianTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await layananEvaluatorService.UpdateChecklistsAsync(id, layananType, checklists);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/expired-months")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<IActionResult> UpdateExpiredMonthsAsync(long id, [FromBody] int? permitExpiredMonths)
    {
        var permit = await dbContext.Set<PenyesuaianTersus>()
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
    [Authorize(Policy = SehatiRole.TersusPenyesuaianEvaluator)]
    public async Task<IActionResult> UpdateAdditionalProvisionsAsync(long id, [FromBody] List<string> additionalProvisions)
    {
        var permitForValidation = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permitForValidation, new ManagePenyesuaianTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var permit = await dbContext.Set<PenyesuaianTersus>().FirstAsync(e => e.Id == id);
        permit.AdditionalProvisions = additionalProvisions;
        dbContext.Update(permit);
        await dbContext.SaveChangesAsync();
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpGet("task/evaluator/approval")]
    [Authorize(Policy = SehatiRole.TersusPenyesuaianEvaluator)]
    public async Task<PaginatedResult<PenyesuaianTersus>> GetAllEvaluatorApprovalTasksAsync()
    {
        var isAdmin = userResolverService.IsAdministrator();
        var userId = userResolverService.GetNameIdentifier();
        List<string> evaluatorUserIds = isAdmin ? null : [userId];

        Queries["taskDefinitionId"] = PenyesuaianTersusTask.EvaluatorApproval;
        var result = await GetAllByTaskAsync(evaluatorUserIds);
        return result;
    }

    [HttpGet("task/coordinator/approval")]
    [Authorize(Policy = SehatiRole.TersusKasi)]
    public async Task<PaginatedResult<PenyesuaianTersus>> GetAllCoordinatorApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PenyesuaianTersusTask.CoordinatorApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kasubdit/approval")]
    [Authorize(Policy = SehatiRole.TersusKasubdit)]
    public async Task<PaginatedResult<PenyesuaianTersus>> GetAllKasubditApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PenyesuaianTersusTask.KasubditApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/direktur/approval")]
    [Authorize(Policy = SehatiRole.TersusDirektur)]
    public async Task<PaginatedResult<PenyesuaianTersus>> GetAllDirekturApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PenyesuaianTersusTask.DirekturApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kabag-hukum/approval")]
    [Authorize(Policy = SehatiRole.KabagHukumHubla)]
    public async Task<PaginatedResult<PenyesuaianTersus>> GetAllKabagHukumApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PenyesuaianTersusTask.KabagHukumApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpPost("{id}/evaluator/approve")]
    [Authorize(Policy = SehatiRole.TersusPenyesuaianEvaluator)]
    public async Task<IActionResult> ApproveEvaluatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<PenyesuaianTersus>()
            .Include(e => e.Evaluators)
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePenyesuaianTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PenyesuaianTersusStatus.ApprovedByEvaluator;

            var transactions = await dbContext.Set<PenyesuaianTersusTransaction>()
                .Where(e => e.FkEntityId == id && e.ProcessInstanceKey == permit.ProcessInstanceKey)
                .OrderByDescending(e => e.Id)
                .AsNoTracking()
                .ToListAsync();

            string revision;
            PenyesuaianTersusStatus nextStatus;
            var firstTransactionAfterSubmission = transactions.FirstOrDefault(e => e.Status != PenyesuaianTersusStatus.Submitted);
            switch (firstTransactionAfterSubmission?.Status)
            {
                case PenyesuaianTersusStatus.ReturnedByKasubdit:
                    revision = SehatiRole.TersusKasubdit;
                    nextStatus = PenyesuaianTersusStatus.ApprovedByKasubdit;
                    break;
                case PenyesuaianTersusStatus.ReturnedByKabagHukum:
                    revision = SehatiRole.KabagHukumHubla;
                    nextStatus = PenyesuaianTersusStatus.ApprovedByKabagHukum;
                    break;
                default:
                    revision = "None";
                    nextStatus = PenyesuaianTersusStatus.ApprovedByCoordinator;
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

        var permit = await dbContext.Set<PenyesuaianTersus>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PenyesuaianTersusStatus.ApprovedByCoordinator;
            var returnStatus = PenyesuaianTersusStatus.ReturnedByCoordinator;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_coordinator", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new TersusTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PenyesuaianTersusStatus.ApprovedByKasubdit, ApprovalStatus = model.Status });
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

        var permit = await dbContext.Set<PenyesuaianTersus>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PenyesuaianTersusStatus.ApprovedByKasubdit;
            var returnStatus = PenyesuaianTersusStatus.ReturnedByKasubdit;

            var isRevision = await dbContext.Set<PenyesuaianTersusTransaction>()
                .Where(e => e.Status == PenyesuaianTersusStatus.ReturnedByDirektur)
                .Where(e => e.FkEntityId == id && e.ProcessInstanceKey == permit.ProcessInstanceKey)
                .AnyAsync();

            List<VariableInputDto> variables = [
                new() { Name = "is_approved_kasubdit", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) },
                new() { Name = "is_revision_direktur", Value = JsonConvert.SerializeObject(isRevision) },
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new TersusTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PenyesuaianTersusStatus.ApprovedByKabagHukum, ApprovalStatus = model.Status });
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

        var permit = await dbContext.Set<PenyesuaianTersus>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PenyesuaianTersusStatus.ApprovedByKabagHukum;
            var returnStatus = PenyesuaianTersusStatus.ReturnedByKabagHukum;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_kabag_hukum", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new TersusTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PenyesuaianTersusStatus.ApprovedByDirektur, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/approve")]
    [Authorize(Policy = SehatiRole.TersusDirektur)]
    public async Task<IActionResult> ApproveAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permitQuery = (IQueryable<PenyesuaianTersus>)dbContext.Set<PenyesuaianTersus>();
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
            var defaultStatus = PenyesuaianTersusStatus.ApprovedByDirektur;
            var returnStatus = PenyesuaianTersusStatus.ReturnedByDirektur;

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

            await mediator.Publish(new TersusTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PenyesuaianTersusStatus.Finished, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (EsignException<PenyesuaianTersusEsignLog> ex)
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

        var permit = await dbContext.Set<PenyesuaianTersus>()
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

                if (paymentRequest.NamaWajibBayar.Length > 50)
                    paymentRequest.NamaWajibBayar = paymentRequest.NamaWajibBayar.Substring(0, 50);

                var simponiBilling = await layananPaymentService.SendLayananBillingAsync(payment, paymentRequest);

                if (isManual.HasValue && isManual.Value)
                {
                    simponiBilling.IsManual = true;
                    await CancelAllBillingJobAsync(permit);
                }

                simponiBilling.FkPaymentId = payment.Id;

                dbContext.Add(simponiBilling);
                await dbContext.SaveChangesAsync();

                var billing = new PenyesuaianTersusBilling
                {
                    FkBillingId = simponiBilling.Id,
                    FkEntityId = permit.Id
                };

                var trans = layananService.GetTransactionModel(permit, PenyesuaianTersusStatus.BillingGenerated);
                permit.LastStatus = PenyesuaianTersusStatus.BillingGenerated;

                dbContext.Add(trans);
                dbContext.Add(billing);
                dbContext.Update(permit);
                await dbContext.SaveChangesAsync();

                await jobService.CheckBillingStatusWithRetryAsync(new CheckBillingStatusJobDto
                {
                    LayananType = LayananType.PenyesuaianTersus,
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
                await layananService.SendMessageAsync(PenyesuaianTersusTask.PaidMessage, id.ToString(),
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
            await layananService.SendMessageAsync(PenyesuaianTersusTask.PaidMessage, id.ToString(),
                JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = true })
            );
        }
        else
        {
            var unpaidAutomaticBillings = await dbContext.Set<PenyesuaianTersusBilling>()
                .Include(e => e.Billing)
                .Where(e => e.FkEntityId == id)
                .Where(e => e.Billing.IsManual == false && e.Billing.PaidDate == null && e.Billing.JobCancellationDate == null)
                .AsNoTracking()
                .ToListAsync();

            if (unpaidAutomaticBillings.Count < 2)
                await layananService.SendMessageAsync(PenyesuaianTersusTask.PaidMessage, id.ToString(),
                    JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = false })
                );
        }

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpGet("{id}/invoice/generate")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<long> GenerateInvoiceAsync(long id)
    {
        var permit = await dbContext.Set<PenyesuaianTersus>()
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
            var trans = layananService.GetTransactionModel(permit, PenyesuaianTersusStatus.InvoiceGenerated);
            permit.LastStatus = PenyesuaianTersusStatus.InvoiceGenerated;

            dbContext.Add(trans);
            dbContext.Add(document);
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
        var permit = await dbContext.Set<PenyesuaianTersus>()
            .Include(e => e.Owner).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Payment).ThenInclude(e => e.PaymentDetails).ThenInclude(e => e.Tariff)
            .Include(e => e.Billings).ThenInclude(e => e.Billing)
            .Include(e => e.BeritaAcara)
            .Include(e => e.Tersus)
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

            var permitDocument = permit.Documents.First(e => e.Type == PenyesuaianTersusDocumentType.SuratIjin);
            var fileUrl = configuration["Host"] + "/api/v1/tersus/penyesuaian/download/private/" + permitDocument.Upload.Url;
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

    private async Task<long> UpdateAsync(PenyesuaianTersus penyesuaian, PenyesuaianTersus model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            if (penyesuaian.FkBeritaAcaraId != model.FkBeritaAcaraId)
            {
                if (penyesuaian.FkTersusId.HasValue)
                    await tersusController.RemoveAsync(penyesuaian.FkTersusId.Value);

                // CLONE TERSUS FROM FEASIBLE TERSUS
                var tersusQuery = (IQueryable<Tersus>)dbContext.Set<Tersus>();
                tersusQuery = tersusController.ApplyCompleteQuery(tersusQuery);
                var tersus = await tersusQuery.AsNoTracking()
                    .Include(e => e.BeritaAcaraPenyesuaian)
                    .AsNoTracking()
                    .FirstAsync(e => e.BeritaAcaraPenyesuaian.Id == model.FkBeritaAcaraId);

                // CLONE TERSUS DOCUMENTS
                foreach (var document in tersus.Documents)
                {
                    var uploadClone = await uploadController.CloneAsync(document.Upload);
                    document.FkUploadId = uploadClone.Id;
                }

                penyesuaian.FkSourceTersusId = tersus.Id;
                penyesuaian.Category = tersus.BeritaAcaraPenyesuaian.Category;
                penyesuaian.PemindahanAsetToken = tersus.BeritaAcaraPenyesuaian.PemindahanAsetToken;
                penyesuaian.FkSourceTuksId = tersus.BeritaAcaraPenyesuaian.FkSourceTuksId;

                tersus.LayananType = LayananType.PenyesuaianTersus;
                tersus.Status = TersusStatus.OnProgress;

                var tersusId = await tersusController.CreateAsync(tersus, false, true, true);
                penyesuaian.FkTersusId = tersusId;
                penyesuaian.FkBeritaAcaraId = model.FkBeritaAcaraId;

                if ((penyesuaian.Category & PenyesuaianTersusCategory.PerubahanNama) > 0 )
                {
                    var beritaAcara = dbContext.Set<BeritaAcaraPenyesuaianTersus>()
                        .Where(e => e.Id == penyesuaian.FkBeritaAcaraId)
                        .Select(e => new BeritaAcaraPenyesuaianTersus
                        {
                            CompanyNameOld = e.CompanyNameOld,
                            CompanyNameNew = e.CompanyNameNew
                        })
                        .AsNoTracking()
                        .FirstAsync();
                    penyesuaian.CompanyNameOld = beritaAcara.Result.CompanyNameOld;
                    penyesuaian.CompanyNameNew = beritaAcara.Result.CompanyNameNew;
                }
            }

            dbContext.Update(penyesuaian);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();
            return penyesuaian.Id;
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    private async Task<PaginatedResult<PenyesuaianTersus>> GetAllByTaskAsync(List<string> evaluatorUserIds = null)
    {
        Queries["state"] = TaskState.Created;
        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        var processInstanceKeys = tasks.Select(e => long.Parse(e.ProcessInstanceKey)).ToList();

        var query = (IQueryable<PenyesuaianTersus>)dbContext.Set<PenyesuaianTersus>();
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

        return new PaginatedResult<PenyesuaianTersus> { Entities = entities, Count = tasks.Count };
    }

    private async Task<PenyesuaianTersusDocument> GenerateInvoiceDocumentAsync(PenyesuaianTersus permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportInvoiceDto
        {
            PermitNumber = permit.Number,
            LayananType = LayananType.PenyesuaianTersus,
            Company = permit.Owner,
            Payment = permit.Payment,
            Billing = billing
        };

        using var documentStream = await documentService.GeneratePenyesuaianTersusInvoiceAsync(request, 11);
        var fileName = "penyesuaian-tersus-invoice-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new PenyesuaianTersusDocument
        {
            Type = PenyesuaianTersusDocumentType.Invoice,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task<PenyesuaianTersusDocument> GenerateReceiptDocumentAsync(PenyesuaianTersus permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportReceiptDto
        {
            Number = permit.Number,
            LayananType = LayananType.PenyesuaianTersus,
            Company = permit.Owner,
            Payment = permit.Payment,
            Billing = billing
        };

        using var documentStream = await documentService.GeneratePenyesuaianTersusReceiptAsync(request, 11);
        var fileName = "penyesuaian-tersus-receipt-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new PenyesuaianTersusDocument
        {
            Type = PenyesuaianTersusDocumentType.Receipt,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task<(PenyesuaianTersusDocument, PenyesuaianTersusEsignLog)> GenerateDocumentAsync(PenyesuaianTersus permit, Employee signer, string passphrase)
    {
        var request = mapper.Map<PenyesuaianTersusGeneratePermitRequestDto>(permit);
        request.Signer = mapper.Map<ReportEmployeeDto>(signer);

        request.PreviousPermitNumber = permit.BeritaAcara.SourceTersus.PermitNumber;
        request.PreviousPermitDate = permit.BeritaAcara.SourceTersus.PermitDate;
        request.PreviousPermitLayananType = permit.BeritaAcara.SourceTersus.LayananType;

        using (var documentStream = await documentService.GeneratePenyesuaianTersusPermitAsync(request, 11))
        {
            var fileName = "penyesuaian-tersus-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
            var signResponse = await documentService.SignAsync(documentStream, new SignDocumentRequestDto
            {
                Path = fileName,
                Nik = signer.Nik,
                Passphrase = passphrase
            });

            var esignLog = new PenyesuaianTersusEsignLog
            {
                LogDate = DateTime.UtcNow,
                Signer = signer.Nik,
                Succeed = string.IsNullOrEmpty(signResponse.Error),
                Message = string.IsNullOrEmpty(signResponse.Error) ? signResponse.Message : signResponse.Error,
                FkEntityId = permit.Id
            };

            if (!string.IsNullOrWhiteSpace(signResponse.Error))
                throw new EsignException<PenyesuaianTersusEsignLog>(esignLog);

            var content = Convert.FromBase64String(signResponse.Base64File);
            using (var ms = new MemoryStream(content))
            {
                uploadController.uploadPath = privateUploadPath;
                var upload = await uploadController.UploadFileAsync(ms, fileName, ms.Length, UploadType.Document);
                var document = new PenyesuaianTersusDocument
                {
                    Type = PenyesuaianTersusDocumentType.SuratIjin,
                    FkEntityId = permit.Id,
                    FkUploadId = upload.Id,
                };

                return (document, esignLog);
            }
        }
    }

    private async Task FinalizePermitAsync(PenyesuaianTersus permit)
    {
        var category = permit.Category;

        var isTuksMenjadiTersus = (category & PenyesuaianTersusCategory.TuksMenjadiTersus) > 0;
        if (isTuksMenjadiTersus)
        {
            await tuksController.InvalidateAsync(permit.FkSourceTuksId.Value);
        }

        var isPerubahanNama = (category & PenyesuaianTersusCategory.PerubahanNama) > 0;
        if (isPerubahanNama)
        {
            await companyController.SyncAsync(permit.FkOwnerId);
        }

        var isPemindahanAset = (category & PenyesuaianTersusCategory.PemindahanAset) > 0;
        if (isPemindahanAset)
        {
            var pemindahanTersus = await dbContext.Set<PemindahanTersus>()
                .Include(e => e.Tersus)
                .Where(e => e.FkCompanyId == permit.FkOwnerId && e.Tersus.Key == permit.Tersus.Key)
                .Where(e => e.Token == permit.PemindahanAsetToken)
                .FirstAsync();

            var tersuses = await dbContext.Set<Tersus>()
                .Include(e => e.Pembangunan)
                .Include(e => e.Pengoperasian)
                .Include(e => e.Pengembangan)
                .Include(e => e.PerpanjanganPengoperasian)
                .Include(e => e.PerpanjanganPembangunan)
                .Include(e => e.PerpanjanganPengembangan)
                .Include(e => e.Penyesuaian)
                .Include(e => e.BeritaAcaraPembangunan)
                .Include(e => e.BeritaAcaraPengoperasian)
                .Include(e => e.BeritaAcaraPengembangan)
                .Include(e => e.BeritaAcaraPerpanjanganPengoperasian)
                .Include(e => e.BeritaAcaraPerpanjanganPembangunan)
                .Include(e => e.BeritaAcaraPerpanjanganPengembangan)
                .Include(e => e.BeritaAcaraPenyesuaian)
                .Where(e => e.FkOwnerId == pemindahanTersus.FkOwnerId && e.Key == pemindahanTersus.Tersus.Key)
                .ToListAsync();

            tersuses.ForEach(tersus =>
            {
                if (tersus.Pembangunan != null)
                    tersus.Pembangunan.FkOwnerId = pemindahanTersus.FkCompanyId;

                if (tersus.BeritaAcaraPembangunan != null)
                    tersus.BeritaAcaraPembangunan.FkOwnerId = pemindahanTersus.FkCompanyId;

                if (tersus.Pengoperasian != null)
                    tersus.Pengoperasian.FkOwnerId = pemindahanTersus.FkCompanyId;

                if (tersus.BeritaAcaraPengoperasian != null)
                    tersus.BeritaAcaraPengoperasian.FkOwnerId = pemindahanTersus.FkCompanyId;

                if (tersus.Pengembangan != null)
                    tersus.Pengembangan.FkOwnerId = pemindahanTersus.FkCompanyId;

                if (tersus.BeritaAcaraPengembangan != null)
                    tersus.BeritaAcaraPengembangan.FkOwnerId = pemindahanTersus.FkCompanyId;

                if (tersus.PerpanjanganPengoperasian != null)
                    tersus.PerpanjanganPengoperasian.FkOwnerId = pemindahanTersus.FkCompanyId;

                if (tersus.BeritaAcaraPerpanjanganPengoperasian != null)
                    tersus.BeritaAcaraPerpanjanganPengoperasian.FkOwnerId = pemindahanTersus.FkCompanyId;

                if (tersus.PerpanjanganPembangunan != null)
                    tersus.PerpanjanganPembangunan.FkOwnerId = pemindahanTersus.FkCompanyId;

                if (tersus.BeritaAcaraPerpanjanganPembangunan != null)
                    tersus.BeritaAcaraPerpanjanganPembangunan.FkOwnerId = pemindahanTersus.FkCompanyId;

                if (tersus.PerpanjanganPengembangan != null)
                    tersus.PerpanjanganPengembangan.FkOwnerId = pemindahanTersus.FkCompanyId;

                if (tersus.BeritaAcaraPerpanjanganPengembangan != null)
                    tersus.BeritaAcaraPerpanjanganPengembangan.FkOwnerId = pemindahanTersus.FkCompanyId;

                if (tersus.Penyesuaian != null)
                    tersus.Penyesuaian.FkOwnerId = pemindahanTersus.FkCompanyId;

                if (tersus.BeritaAcaraPenyesuaian != null)
                    tersus.BeritaAcaraPenyesuaian.FkOwnerId = pemindahanTersus.FkCompanyId;

                dbContext.Update(tersus);
            });
        }

        await tersusController.InvalidateAsync(permit.FkSourceTersusId.Value);
        if (permit.BeritaAcara.FkSourceTersusId != null)
            await tersusController.InvalidateAsync(permit.BeritaAcara.FkSourceTersusId.Value);

        var tersus = await tersusController.FinalizeAsync(permit.FkTersusId.Value);
        tersus.Number = permit.Number;
        tersus.PermitNumber = permit.PermitNumber;
        tersus.PermitDate = permit.PermitDate;

        var trans = layananService.GetTransactionModel(permit, PenyesuaianTersusStatus.Finished);
        permit.LastStatus = PenyesuaianTersusStatus.Finished;

        // MOVE SURAT IJIN FROM PRIVATE TO PUBLIC
        var document = permit.Documents.Where(e => e.Type == PenyesuaianTersusDocumentType.SuratIjin).First();
        var sourcePath = Path.GetDirectoryName(Path.Combine(privateUploadPath, document.Upload.Url));
        var destinationPath = Path.GetDirectoryName(Path.Combine(publicUploadPath, document.Upload.Url));
        await storageService.MoveDirectoryAsync(sourcePath, destinationPath);

        dbContext.Add(trans);
        dbContext.Update(permit);
    }

    private async Task RejectAsync(PenyesuaianTersus model)
    {
        var fullName = userResolverService.GetFullName();
        var nip = userResolverService.GetNip();

        await CancelAllBillingJobAsync(model);
        await tersusController.RejectAsync(model.FkTersusId.Value);

        // REMOVE TTE DOCUMENTS
        var permitDocument = await dbContext.Set<PenyesuaianTersusDocument>()
            .Include(e => e.Upload)
            .Where(e => e.FkEntityId == model.Id)
            .Where(e => e.Type == PenyesuaianTersusDocumentType.SuratIjin)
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

    private async Task ReviseAsync(PenyesuaianTersus model)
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

    private async Task CancelAllBillingJobAsync(PenyesuaianTersus permit)
    {
        var toBeJobCancelledBillings = await dbContext.Set<PenyesuaianTersusBilling>()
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

    private async Task<PenyesuaianTersus> GetForValidationByIdAsync(long id)
    {
        return await dbContext.Set<PenyesuaianTersus>()
            .Include(e => e.Evaluators)
            .Where(e => e.Id == id)
            .Select(e => new PenyesuaianTersus
            {
                Id = e.Id,
                LastStatus = e.LastStatus,
                FkOwnerId = e.FkOwnerId,
                Evaluators = e.Evaluators.Select(ev => new PenyesuaianTersusEvaluator
                {
                    FkEvaluatorId = ev.FkEvaluatorId,
                }).ToList()
            })
            .AsNoTracking()
            .FirstAsync();
    }

    protected override Task<IQueryable<PenyesuaianTersus>> ApplyQueryAsync(IQueryable<PenyesuaianTersus> query)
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

    protected IQueryable<PenyesuaianTersus> ApplyRoleFilter(IQueryable<PenyesuaianTersus> query)
    {
        var nib = userResolverService.GetNib();
        var userId = userResolverService.GetNameIdentifier();
        var isAdmin = userResolverService.IsAdministrator();
        var isEvaluator = userResolverService.IsTersusPenyesuaianEvaluator();

        if (!string.IsNullOrWhiteSpace(nib))
            query = query.Where(e => e.FkOwnerId == nib);
        else if (!isAdmin)
            query = query.Where(e => e.LastStatus != null);

        if (isEvaluator)
            query = query.Where(e => e.Evaluators.Any(ev => ev.FkEvaluatorId == userId));

        return query;
    }

    protected IQueryable<PenyesuaianTersus> ApplyCompleteQuery(IQueryable<PenyesuaianTersus> query)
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

    protected IQueryable<PenyesuaianTersus> ApplyViewQuery(IQueryable<PenyesuaianTersus> query)
    {
        query = query
            .Include(e => e.BeritaAcara).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<PenyesuaianTersus> ApplyEditQuery(IQueryable<PenyesuaianTersus> query)
    {
        query = query
            .Include(e => e.BeritaAcara)
            .Include(e => e.Documents)
            .Include(e => e.Tersus).ThenInclude(e => e.Documents)
            .Include(e => e.Tersus).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<PenyesuaianTersus> ApplyListQuery(IQueryable<PenyesuaianTersus> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Tersus).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<PenyesuaianTersus> ApplyTaskListQuery(IQueryable<PenyesuaianTersus> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<PenyesuaianTersus> ApplyReportQuery(IQueryable<PenyesuaianTersus> query)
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
            .Include(e => e.BeritaAcara).ThenInclude(e => e.SourceTersus).ThenInclude(e => e.Company);

        query = query.AsSplitQuery();

        return query;
    }
}
