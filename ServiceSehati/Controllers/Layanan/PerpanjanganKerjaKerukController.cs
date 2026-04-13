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
using Model.Layanan.KerjaKeruk;
using Model.Layanan.KerjaKeruk.Dto;
using Model.Layanan.PerpanjanganKerjaKeruk;
using Model.Layanan.PerpanjanganKerjaKeruk.Dto;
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

// # PJ Keruk (controller), # controller sb
[Produces("application/json")]
[Route("api/v1/keruk/perpanjangan")]
[Authorize(Policy = "Bearer")]
public class PerpanjanganKerjaKerukController : CrudControllerAsync<KerjaKeruk, long>
{
    private const string publicUploadPath = "Assets/Keruk/Public";
    private const string privateUploadPath = "Assets/Keruk/Private";

    private readonly ILogger<PerpanjanganKerjaKerukController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly IConfiguration configuration;
    private readonly UserResolverService userResolverService;
    private readonly IDocumentService documentService;
    private readonly IMapper mapper;
    private readonly IMediator mediator;
    private readonly IJobService jobService;
    private readonly IStorageService storageService;

    private readonly KerjaKerukController kerjaKerukController;
    private readonly SehatiUploadController uploadController;

    private readonly LayananType layananType = LayananType.PerpanjanganKerjaKeruk;
    private readonly ILayananService<KerjaKeruk, KerjaKerukStatus, KerjaKerukTransaction, KerjaKerukNote> layananService;
    private readonly ILayananPaymentService<KerjaKeruk, KerjaKerukBilling> layananPaymentService;
    private readonly ILayananOssService<KerjaKeruk> layananOssService;
    private readonly ILayananEvaluatorService<KerjaKeruk, KerjaKerukEvaluator, KerjaKerukChecklist> layananEvaluatorService;

    public PerpanjanganKerjaKerukController(
        SehatiDbContext dbContext,
        IAuthorizationService authorizationService,
        IConfiguration configuration,
        UserResolverService userResolverService,
        IDocumentService documentService,
        IMapper mapper,
        IMediator mediator,
        IJobService jobService,
        IStorageService storageService,
        KerjaKerukController kerjaKerukController,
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
        this.kerjaKerukController = kerjaKerukController;
        this.uploadController = uploadController;
        this.uploadController.uploadPath = publicUploadPath;

        layananService = layananServiceFactory.Create<
            KerjaKeruk,
            KerjaKerukStatus,
            KerjaKerukTransaction,
            KerjaKerukNote
            >(layananType);
        layananOssService = layananOssServiceFactory.Create<KerjaKeruk>(layananType);
        layananPaymentService = layananPaymentServiceFactory.Create<KerjaKeruk, KerjaKerukBilling>(layananType);
        layananEvaluatorService = layananEvaluatorServiceFactory.Create<KerjaKeruk, KerjaKerukEvaluator, KerjaKerukChecklist>(layananType);
    }

    [Authorize(Policy = SehatiPrivilege.ReadPerpanjanganKerjaKeruk)]
    public override async Task<IList<KerjaKeruk>> GetAllAsync()
    {
        var query = (IQueryable<KerjaKeruk>)dbContext.Set<KerjaKeruk>();
        query = await ApplyQueryAsync(query);
        query = query.Where(e => e.LayananType == LayananType.PerpanjanganKerjaKeruk);
        query = ApplyPageAndSort(query);

        var entities = await query.ToListAsync();
        return entities;
    }

    [Authorize(Policy = SehatiPrivilege.ReadPerpanjanganKerjaKeruk)]
    public override Task<KerjaKeruk> GetAsync(long id)
    {
        return base.GetAsync(id);
    }

    [Authorize(Policy = SehatiPrivilege.ReadPerpanjanganKerjaKeruk)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    public override async Task<long> PostAsync([FromBody] KerjaKeruk model)
    {
        throw new NotImplementedException();
    }

    public override async Task<long> PutAsync([FromBody] KerjaKeruk model)
    {
        KerjaKeruk permit = await kerjaKerukController.GetPermitForFormAsync(model.Id, taskDefinitionId: null);

        if (permit.ProcessInstanceKey == null)
        {
            var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
            if (!authorizationResult.Succeeded)
                throw new ForbiddenException();
        }

        if (permit.LastStatus == KerjaKerukStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == KerjaKerukStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        if (permit.ProcessInstanceKey != null)
        {
            var allowUpdate = await IsInstanceOnTasksAsync(permit.ProcessInstanceKey?.ToString(), new List<string>() {
                PerpanjanganKerjaKerukTask.EvaluatorApproval,
            });

            if (allowUpdate)
            {
                bool isAdmin = userResolverService.IsAdministrator();
                bool isEvaluator = userResolverService.GetRoles().Find(role => role == SehatiRole.PerpanjanganKerjaKerukEvaluator) != null;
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
        if (permit.LastStatus != null && permit.FkRenewalSourceId != null && model.FkRenewalSourceId != permit.FkRenewalSourceId)
        {
            throw new BadRequestException("Tidak dapat mengganti Kegiatan Kerja yang akan diperpanjang.");
        }

        var validator = new UpdateKerjaKerukValidator(KerjaKerukValidatorType.PerpanjanganFormPemohon, validateDocuments: false);
        await validator.ValidateAndThrowAsync(model);
        #endregion validation

        var permitId = await UpdateAsync(permit, model);
        return permitId;
    }

    public override async Task<long> DeleteAsync(long id)
    {
        throw new NotImplementedException();
    }

    [HttpGet("feasible-for-permit")]
    [Authorize(Policy = SehatiRole.Company)]
    public async Task<List<PerpanjanganKerjaKerukFeasibleForPermitDto>> GetAllFeasibleForPermitAsync()
    {
        var number = GetQueryString<string>("keywords");
        var query = (IQueryable<KerjaKeruk>)dbContext.Set<KerjaKeruk>();

        query = ApplyFeasibleForPermitRoleFilter(query);
        query = query
            .Where(e => e.LastStatus == KerjaKerukStatus.Finished && e.InvalidatedDate == null)
            .Where(e => !dbContext.Set<KerjaKeruk>().Any(d => // not used in any ongoing permit (exclude rejected & draft)
                d.FkRenewalSourceId == e.Id &&
                !(d.LastStatus == KerjaKerukStatus.Rejected || d.LastStatus == null))
            )
            .Where(e => EF.Functions.ILike(e.Number, "%" + number + "%"))
            .AsNoTracking();

        return await query.Select(e => new PerpanjanganKerjaKerukFeasibleForPermitDto
        {
            Id = e.Id,
            Number = e.Number
        }).ToListAsync();
    }

    // # audit (assign), # assign audit
    [HttpPost("{id}/assign-audit-date")]
    [Authorize(Policy = SehatiRole.PerpanjanganKerjaKerukEvaluator)]
    public async Task<IActionResult> AssignAuditDateAsync(long id, [FromBody] AssignAuditDateDto model)
    {
        var taskDefinitionId = PerpanjanganKerjaKerukTask.AssignAuditDate;
        KerjaKeruk permit = await kerjaKerukController.GetPermitForFormAsync(id, taskDefinitionId);

        // validate

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePerpanjanganKerjaKerukInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        bool allowFormUpdate = await IsInstanceOnTaskAsync(permit.ProcessInstanceKey?.ToString(), taskDefinitionId);

        // validasi
        if (!allowFormUpdate)
            throw new ForbiddenException();
        if (permit.LastStatus == KerjaKerukStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == KerjaKerukStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        permit.AuditDate = DateHelper.GetUtcToday(model.Date);
        dbContext.Update(permit);
        await dbContext.SaveChangesAsync();

        return Ok(new RequestResult() { Message = "Success" });
    }

    // # submit, # kirim
    [HttpGet("{id}/submit")]
    public async Task<long> SubmitAsync(long id)
    {
        var permit = await dbContext.Set<KerjaKeruk>()
            .Include(e => e.Owner)
            .Where(e => e.Id == id && e.LayananType == layananType)
            .FirstAsync();

        // validasi source renewal ID
        if (permit.FkRenewalSourceId == null)
            throw new BadRequestException("Kegiatan Kerja yang akan diperpanjang belum dipilih.");

        // validasi ongoing permit
        var ongoingPermitQuery = (IQueryable<KerjaKeruk>)dbContext.Set<KerjaKeruk>();
        ongoingPermitQuery = ongoingPermitQuery.AsNoTracking();
        var ongoingPermit = await ongoingPermitQuery
            .Where(e => e.FkRenewalSourceId == permit.FkRenewalSourceId && e.Id != permit.Id && e.InvalidatedDate == null && e.LastStatus != null)
            .FirstOrDefaultAsync();

        if (ongoingPermit != null)
            throw new BadRequestException("Masih ada permohonan yang sedang berjalan dengan nomor permohonan " + ongoingPermit.Number);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (permit.ProcessInstanceKey != null)
            throw new BadRequestException("Permohonan ini sudah diajukan.");
        if (permit.LastStatus == KerjaKerukStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        // VALIDATION
        #region validation
        var validator = new UpdateKerjaKerukValidator(KerjaKerukValidatorType.PerpanjanganFormPemohon, validateDocuments: false);
        await validator.ValidateAndThrowAsync(permit);
        #endregion validation

        IProcessInstanceResponse response = null;

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            string kodeSatker = SehatiCommon.DirektoratKepelabuhananSatkerCode;
            bool isPermit = false;

            permit.Number = string.IsNullOrWhiteSpace(permit.Number)
                ? await layananService.GetNumberAsync(LayananType.PerpanjanganKerjaKeruk, kodeSatker, isPermit)
                : permit.Number;

            var variables = new Dictionary<string, object>
            {
                { "id", id },
                { "type", LayananType.PerpanjanganKerjaKeruk },
                { "number", permit.Number },
                { "oss_license_id", permit.OssLicenseId },
                { "nib", permit.FkCompanyId },
            };

            response = await layananService.StartWorkflowInstance(SehatiBpmn.PerpanjanganKerjaKeruk, JsonConvert.SerializeObject(variables));

            permit.PermitNumber = null;
            permit.SubmissionDate = DateTime.UtcNow;
            permit.ProcessInstanceKey = response.ProcessInstanceKey;
            permit.ProcessInstanceVersion = response.Version;
            permit.LastStatus = KerjaKerukStatus.Submitted;

            // ASSIGN EVALUATOR
            var evaluator = await dbContext.Set<KerjaKerukEvaluator>()
                .Include(e => e.Evaluator).ThenInclude(e => e.Employee)
                .Where(e => e.FkEntityId == id)
                .FirstOrDefaultAsync();

            SehatiUser evaluatorUser = evaluator?.Evaluator;
            if (evaluator == null)
            {
                evaluatorUser = await layananEvaluatorService.GetLeastTaskedEvaluatorAsync(SehatiRole.PerpanjanganKerjaKerukEvaluator, 14);
                if (evaluatorUser == null)
                    throw new BadRequestException("Tidak ada evaluator aktif.");
                evaluator = new KerjaKerukEvaluator { FkEntityId = permit.Id, FkEvaluatorId = evaluatorUser.Id };
                await layananService.UpdateVariablesAsync(permit.ProcessInstanceKey.Value, JsonConvert.SerializeObject(new { evaluator_user_ids = new List<string> { evaluatorUser.Id } }));
                dbContext.Add(evaluator);
            }

            var trans = layananService.GetTransactionModel(permit, KerjaKerukStatus.Submitted);

            dbContext.Add(trans);
            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            _ = layananOssService.SendLicenseStatusAsync(permit, permit.FkCompanyId, evaluatorUser.Employee.Nip, evaluatorUser.Employee.Name, OssLicenseStatus.Submit);
            await mediator.Publish(new LayananSubmittedEvent { Number = permit.Number, LayananType = layananType, Company = permit.Owner });
            await mediator.Publish(new KerjaKerukTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukStatus.PerpanjanganAuditDateAssigned });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, LayananType = layananType, ApplicantId = permit.FkOwnerId, Status = ((int)KerjaKerukStatus.Submitted).ToString() });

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

    [HttpGet("{id}/note")]
    public async Task<IList<KerjaKerukNote>> GetAllNotesAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePerpanjanganKerjaKerukRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var nib = userResolverService.GetNib();
        return await layananService.GetAllNotesAsync(id, nib == null ? null : true);
    }

    [HttpPost("{id}/note")]
    public async Task<KerjaKerukNote> CreateNoteAsync(long id, [FromBody] KerjaKerukNote model)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePerpanjanganKerjaKerukRequirement());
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

    // # preview
    [HttpGet("{id}/preview")]
    [AllowAnonymous]
    public async Task<FileStreamResult> PreviewAsync(long id)
    {
        var permitQuery = (IQueryable<KerjaKeruk>)dbContext.Set<KerjaKeruk>();
        permitQuery = ApplyReportQuery(permitQuery);
        permitQuery = permitQuery.AsNoTracking();
        var permit = await permitQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePerpanjanganKerjaKerukInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var request = mapper.Map<KerjaKerukGeneratePermitRequestDto>(permit);
        var documentStream = await documentService.GeneratePerpanjanganKerjaKerukPermitAsync(request, 11);
        return new FileStreamResult(documentStream, "application/pdf");
    }

    [HttpGet("{id}/transaction/last")]
    public async Task<KerjaKerukTransaction> GetLastTransactionAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePerpanjanganKerjaKerukRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var statuses = GetQueryStrings<int>("st");
        var transaction = await dbContext.Set<KerjaKerukTransaction>()
            .Where(e => e.FkEntityId == id && statuses.Contains((int)e.Status))
            .OrderByDescending(e => e.Id)
            .AsNoTracking()
            .FirstOrDefaultAsync();

        return transaction;
    }

    [HttpPost("{id}/assign-evaluator")]
    [Authorize(Policy = SehatiRole.PerpanjanganKerjaKerukCoordinator)]
    public async Task<IActionResult> AssignEvaluatorAsync(long id, [FromBody] AssignEvaluatorDto model)
    {
        var permit = await dbContext.Set<KerjaKeruk>().Where(e => e.Id == id)
            .Select(e => new KerjaKeruk()
            {
                ProcessInstanceKey = e.ProcessInstanceKey,
                LastStatus = e.LastStatus,
            })
            .FirstAsync();
        var processInstanceKey = permit?.ProcessInstanceKey;

        if (model.EmployeeUserIds.Count == 0)
            throw new BadRequestException("Harap lengkapi evaluator.");

        if (permit.LastStatus == KerjaKerukStatus.Revised || permit.LastStatus == KerjaKerukStatus.Submitted || permit.LastStatus == KerjaKerukStatus.PerpanjanganAuditDateAssigned)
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
    [Authorize(Policy = SehatiPrivilege.ReadPerpanjanganKerjaKeruk)]
    public async Task<Upload> UploadFileAsync([FromForm] UploadFileDto model)
    {
        var upload = await uploadController.UploadFileAsync(model, "application/pdf");
        return upload;
    }

    [HttpGet("download/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    [Authorize(Policy = SehatiPrivilege.ReadPerpanjanganKerjaKeruk)]
    public async Task<FileStreamResult> DownloadAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }

    [HttpGet("download/private/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    [NotGenerated]
    [Authorize(Policy = SehatiPrivilege.ReadPerpanjanganKerjaKerukInternal)]
    public async Task<FileStreamResult> DownloadPrivateAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        uploadController.uploadPath = privateUploadPath;
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }

    [HttpGet("mock")]
    public async Task MockAsync()
    {
        var layananCode = await dbContext.Set<LayananCode>().FirstAsync(e => e.Type == LayananType.PerpanjanganKerjaKeruk);
        var receiveNibData = await MockDataHelper.MockOssRequestAsync(layananCode);
        receiveNibData.Data.Nib = userResolverService.GetNib();
        await layananOssService.ReceiveNibAsync(receiveNibData);
    }

    // # checklist
    [HttpGet("{id}/checklist")]
    public async Task<List<KerjaKerukChecklist>> GetAllChecklistsAsync(long id)
    {
        return await layananEvaluatorService.GetAllChecklistsAsync(id);
    }

    [HttpPost("{id}/checklist")]
    public async Task<IActionResult> UpdateChecklistsAsync(long id, [FromBody] List<KerjaKerukChecklist> checklists)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePerpanjanganKerjaKerukInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await layananEvaluatorService.UpdateChecklistsAsync(id, layananType, checklists);
        return Ok(new RequestResult() { Message = "Success" });
    }

    // # expired
    [HttpPost("{id}/expired-months")]
    [Authorize(Policy = SehatiRole.PerpanjanganKerjaKerukEvaluator)]
    public async Task<IActionResult> UpdateExpiredMonthsAsync(long id, [FromBody] int? permitExpiredMonths)
    {
        throw new NotImplementedException();

        var permit = await dbContext.Set<KerjaKeruk>().FirstAsync(e => e.Id == id);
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
    [Authorize(Policy = SehatiRole.PerpanjanganKerjaKerukEvaluator)]
    public async Task<IActionResult> UpdateExpiredDurationAsync(long id, [FromBody] PermitExpiredDurationDto model)
    {
        var permit = await dbContext.Set<KerjaKeruk>().FirstAsync(e => e.Id == id);
        bool hasChanges = false;
        var taskDefinitionId = PerpanjanganKerjaKerukTask.EvaluatorApproval;

        // VALIDATE
        #region validationn
        if (permit.LastStatus == KerjaKerukStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == KerjaKerukStatus.Rejected)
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

    // # audit (list)
    [HttpGet("task/evaluator/assign-audit-date")]
    [Authorize(Policy = SehatiRole.PerpanjanganKerjaKerukEvaluator)]
    public async Task<PaginatedResult<KerjaKeruk>> GetAllAssignAuditDateTasksAsync()
    {
        Queries["taskDefinitionId"] = PerpanjanganKerjaKerukTask.AssignAuditDate;
        var result = await GetAllByTaskAsync();
        return result;
    }

    // # evaluator
    [HttpGet("task/evaluator/approval")]
    [Authorize(Policy = SehatiRole.PerpanjanganKerjaKerukEvaluator)]
    public async Task<PaginatedResult<KerjaKeruk>> GetAllEvaluatorApprovalTasksAsync()
    {
        var isAdmin = userResolverService.IsAdministrator();
        var userId = userResolverService.GetNameIdentifier();
        List<string> evaluatorUserIds = isAdmin ? null : [userId];

        Queries["taskDefinitionId"] = PerpanjanganKerjaKerukTask.EvaluatorApproval;
        var result = await GetAllByTaskAsync(evaluatorUserIds);
        return result;
    }

    [HttpGet("task/coordinator/approval")]
    [Authorize(Policy = SehatiRole.PerpanjanganKerjaKerukCoordinator)]
    public async Task<PaginatedResult<KerjaKeruk>> GetAllCoordinatorApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PerpanjanganKerjaKerukTask.CoordinatorApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kasubdit/approval")]
    [Authorize(Policy = SehatiRole.PerpanjanganKerjaKerukKasubdit)]
    public async Task<PaginatedResult<KerjaKeruk>> GetAllKasubditApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PerpanjanganKerjaKerukTask.KasubditApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/direktur/approval")]
    [Authorize(Policy = SehatiRole.PerpanjanganKerjaKerukDirektur)]
    public async Task<PaginatedResult<KerjaKeruk>> GetAllDirekturApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PerpanjanganKerjaKerukTask.DirekturApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kabag-hukum/approval")]
    [Authorize(Policy = SehatiRole.KabagHukumHubla)]
    public async Task<PaginatedResult<KerjaKeruk>> GetAllKabagHukumApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PerpanjanganKerjaKerukTask.KabagHukumApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/sesdit/approval")]
    [Authorize(Policy = SehatiRole.SesditHubla)]
    public async Task<PaginatedResult<KerjaKeruk>> GetAllSesditApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PerpanjanganKerjaKerukTask.SesditApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    // # dirjen
    [HttpGet("task/dirjen/approval")]
    [Authorize(Policy = SehatiRole.DirjenHubla)]
    public async Task<PaginatedResult<KerjaKeruk>> GetAllDirjenApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PerpanjanganKerjaKerukTask.DirjenApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    // # approve audit, # audit (approve)
    [HttpPost("{id}/approve-audit-date")]
    [Authorize(Policy = SehatiRole.PerpanjanganKerjaKerukEvaluator)]
    public async Task<IActionResult> ApproveAuditDateAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<KerjaKeruk>()
            .Include(e => e.Evaluators)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePerpanjanganKerjaKerukInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), PerpanjanganKerjaKerukTask.AssignAuditDate);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve)
        {
            if (permit.AuditDate == null)
                throw new BadRequestException("Harap isi tanggal audit.");
        }

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = KerjaKerukStatus.PerpanjanganAuditDateAssigned;
    
            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, ReviseAsync, RejectAsync);
            await transaction.CommitAsync();

            await mediator.Publish(new KerjaKerukTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukStatus.PerpanjanganApprovedByEvaluator, ApprovalStatus = model.Status });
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
    [Authorize(Policy = SehatiRole.PerpanjanganKerjaKerukEvaluator)]
    public async Task<IActionResult> ApproveEvaluatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<KerjaKeruk>()
            .Include(e => e.Evaluators)
            .Include(e => e.Checklists)
            .Include(e => e.Documents.Where(x => x.Type == KerjaKerukDocumentType.DokumenBeritaAcara))
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePerpanjanganKerjaKerukInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), PerpanjanganKerjaKerukTask.EvaluatorApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        await kerjaKerukController.ValidateEvaluatorApproval(permit, model);

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = KerjaKerukStatus.PerpanjanganApprovedByEvaluator;

            var isRevision = await dbContext.Set<KerjaKerukTransaction>()
               .Where(e => e.Status == KerjaKerukStatus.PerpanjanganReturnedByDirjen || e.Status == KerjaKerukStatus.PerpanjanganReturnedByKabagHukum || e.Status == KerjaKerukStatus.PerpanjanganReturnedBySesdit)
               .Where(e => e.FkEntityId == id)
               .AnyAsync();
            var nextStatusNumber = isRevision ? (int)KerjaKerukStatus.PerpanjanganApprovedByKabagHukum : (int)KerjaKerukStatus.PerpanjanganApprovedByCoordinator;

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "is_revision", Value = JsonConvert.SerializeObject(isRevision) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, ReviseAsync, RejectAsync, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new KerjaKerukTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = nextStatusNumber, ApprovalStatus = model.Status });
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
    [Authorize(Policy = SehatiRole.PerpanjanganKerjaKerukEvaluator)]
    public async Task<IActionResult> UpdateEvaluatorFormAsync(long id, [FromBody] KerjaKeruk model)
    {
        var taskDefinitionId = PerpanjanganKerjaKerukTask.EvaluatorApproval;
        KerjaKeruk permit = await kerjaKerukController.GetPermitForFormAsync(id, taskDefinitionId);

        // validate

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePerpanjanganKerjaKerukInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        bool allowFormUpdate = await IsInstanceOnTaskAsync(permit.ProcessInstanceKey?.ToString(), taskDefinitionId);

        if (!allowFormUpdate)
            throw new ForbiddenException();
        if (permit.LastStatus == KerjaKerukStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == KerjaKerukStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        var validator = new UpdateKerjaKerukValidator(KerjaKerukValidatorType.PerpanjanganFormSertifikatStandar, validateDocuments: true);
        await validator.ValidateAndThrowAsync(model);

        kerjaKerukController.PartialUpdate(permit, model, taskDefinitionId);
        dbContext.Update(permit);
        await dbContext.SaveChangesAsync();

        return Ok(new RequestResult() { Message = "Success" });
    }

    // # approve coordinator
    [HttpPost("{id}/coordinator/approve")]
    [Authorize(Policy = SehatiRole.PerpanjanganKerjaKerukCoordinator)]
    public async Task<IActionResult> ApproveCoordinatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status != ApprovalStatus.Approve && model.Status != ApprovalStatus.Return)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<KerjaKeruk>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), PerpanjanganKerjaKerukTask.CoordinatorApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = KerjaKerukStatus.PerpanjanganApprovedByCoordinator;
            var returnStatus = KerjaKerukStatus.PerpanjanganReturnedByCoordinator;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_coordinator", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new KerjaKerukTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukStatus.PerpanjanganApprovedByKasubdit, ApprovalStatus = model.Status });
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
    [Authorize(Policy = SehatiRole.PerpanjanganKerjaKerukKasubdit)]
    public async Task<IActionResult> ApproveKasubditAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status != ApprovalStatus.Approve && model.Status != ApprovalStatus.Return)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<KerjaKeruk>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), PerpanjanganKerjaKerukTask.KasubditApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = KerjaKerukStatus.PerpanjanganApprovedByKasubdit;
            var returnStatus = KerjaKerukStatus.PerpanjanganReturnedByKasubdit;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_kasubdit", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new KerjaKerukTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukStatus.PerpanjanganApprovedByDirektur, ApprovalStatus = model.Status });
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
    [Authorize(Policy = SehatiRole.PerpanjanganKerjaKerukDirektur)]
    public async Task<IActionResult> ApproveDirekturAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status != ApprovalStatus.Approve && model.Status != ApprovalStatus.Return)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<KerjaKeruk>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), PerpanjanganKerjaKerukTask.DirekturApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = KerjaKerukStatus.PerpanjanganApprovedByDirektur;
            var returnStatus = KerjaKerukStatus.PerpanjanganReturnedByDirektur;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_direktur", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new KerjaKerukTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukStatus.PerpanjanganApprovedByKabagHukum, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve kabag-hukum
    [HttpPost("{id}/kabag-hukum/approve")]
    [Authorize(Policy = SehatiRole.KabagHukumHubla)]
    public async Task<IActionResult> ApproveKabagHukumAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status != ApprovalStatus.Approve && model.Status != ApprovalStatus.Return)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<KerjaKeruk>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), PerpanjanganKerjaKerukTask.KabagHukumApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = KerjaKerukStatus.PerpanjanganApprovedByKabagHukum;
            var returnStatus = KerjaKerukStatus.PerpanjanganReturnedByKabagHukum;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_kabag_hukum", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new KerjaKerukTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukStatus.PerpanjanganApprovedBySesdit, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve sesdit
    [HttpPost("{id}/sesdit/approve")]
    [Authorize(Policy = SehatiRole.SesditHubla)]
    public async Task<IActionResult> ApproveSesditAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status != ApprovalStatus.Approve && model.Status != ApprovalStatus.Return)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<KerjaKeruk>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), PerpanjanganKerjaKerukTask.SesditApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = KerjaKerukStatus.PerpanjanganApprovedBySesdit;
            var returnStatus = KerjaKerukStatus.PerpanjanganReturnedBySesdit;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_sesdit", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new KerjaKerukTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukStatus.PerpanjanganApprovedByDirjen, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve dirjen, # sign
    [HttpPost("{id}/approve")]
    [Authorize(Policy = SehatiRole.DirjenHubla)]
    public async Task<IActionResult> ApproveAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permitQuery = (IQueryable<KerjaKeruk>)dbContext.Set<KerjaKeruk>();
        permitQuery = ApplyReportQuery(permitQuery);
        permitQuery = permitQuery
            .Include(e => e.Checklists)
            .Where(e => e.Id == id);

        var permit = await permitQuery.FirstAsync();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), PerpanjanganKerjaKerukTask.DirjenApproval);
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
            var defaultStatus = KerjaKerukStatus.PerpanjanganApprovedByDirjen;
            var returnStatus = KerjaKerukStatus.PerpanjanganReturnedByDirjen;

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

            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });
            if (model.Status == ApprovalStatus.Return)
            {
                await mediator.Publish(new KerjaKerukTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukStatus.PerpanjanganApprovedByEvaluator, ApprovalStatus = model.Status });
            }

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (EsignException<KerjaKerukEsignLog> ex)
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

    // # billing
    [HttpGet("{id}/billing/generate")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<SimponiBilling> GenerateBillingAsync(long id)
    {
        var jobHealthStatus = await jobService.CheckHealthAsync();
        if (jobHealthStatus != HealthStatus.Healthy)
            throw new InternalServerErrorException("Service job is down.");

        var isManual = GetQueryString<bool?>("isManual");

        var permit = await dbContext.Set<KerjaKeruk>()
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

                var billing = new KerjaKerukBilling
                {
                    FkBillingId = simponiBilling.Id,
                    FkEntityId = permit.Id
                };

                var trans = layananService.GetTransactionModel(permit, KerjaKerukStatus.BillingGenerated);
                permit.LastStatus = KerjaKerukStatus.BillingGenerated;

                dbContext.Add(trans);
                dbContext.Add(billing);
                dbContext.Update(permit);
                await dbContext.SaveChangesAsync();

                await jobService.CheckBillingStatusWithRetryAsync(new CheckBillingStatusJobDto
                {
                    LayananType = LayananType.PerpanjanganKerjaKeruk,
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
                await layananService.SendMessageAsync(PerpanjanganKerjaKerukTask.PaidMessage, id.ToString(),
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
            await layananService.SendMessageAsync(PerpanjanganKerjaKerukTask.PaidMessage, id.ToString(),
                JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = true })
            );
        }
        else
        {
            var unpaidAutomaticBillings = await dbContext.Set<KerjaKerukBilling>()
                .Include(e => e.Billing)
                .Where(e => e.FkEntityId == id)
                .Where(e => e.Billing.IsManual == false && e.Billing.PaidDate == null && e.Billing.JobCancellationDate == null)
                .AsNoTracking()
                .ToListAsync();

            if (unpaidAutomaticBillings.Count < 2)
                await layananService.SendMessageAsync(PerpanjanganKerjaKerukTask.PaidMessage, id.ToString(),
                    JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = false })
                );
        }

        return Ok(new RequestResult() { Message = "Success" });
    }

    // # invoice
    [HttpGet("{id}/invoice/generate")]
    public async Task<long> GenerateInvoiceAsync(long id)
    {
        var permit = await dbContext.Set<KerjaKeruk>()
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
            var trans = layananService.GetTransactionModel(permit, KerjaKerukStatus.InvoiceGenerated);
            permit.LastStatus = KerjaKerukStatus.InvoiceGenerated;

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
    public async Task<long> GenerateReceiptAsync(long id)
    {
        var permit = await dbContext.Set<KerjaKeruk>()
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

            var permitDocument = permit.Documents.First(e => e.Type == KerjaKerukDocumentType.SuratIjin);
            var fileUrl = configuration["Host"] + "/api/v1/keruk/perpanjangan/download/private/" + permitDocument.Upload.Url;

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

    private async Task<PaginatedResult<KerjaKeruk>> GetAllByTaskAsync(List<string> evaluatorUserIds = null)
    {
        Queries["state"] = TaskState.Created;
        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        var processInstanceKeys = tasks.Select(e => long.Parse(e.ProcessInstanceKey)).ToList();

        var query = (IQueryable<KerjaKeruk>)dbContext.Set<KerjaKeruk>();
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

        return new PaginatedResult<KerjaKeruk> { Entities = entities, Count = tasks.Count };
    }

    // # update
    private async Task<long> UpdateAsync(KerjaKeruk permit, KerjaKeruk model)
    {
        KerjaKeruk sourcePermit = null;
        bool isSourcePermitChanged = (permit.LastStatus == null && permit.FkRenewalSourceId != model.FkRenewalSourceId);

        if (isSourcePermitChanged)
        {
            var sourcePermitQuery = (IQueryable<KerjaKeruk>)dbContext.Set<KerjaKeruk>();
            sourcePermitQuery = kerjaKerukController.ApplyCompleteQuery(sourcePermitQuery);
            sourcePermitQuery = sourcePermitQuery.AsNoTracking();
            sourcePermit = await sourcePermitQuery
                .FirstOrDefaultAsync(e => e.Id == model.FkRenewalSourceId);

            if (sourcePermit == null)
                throw new BadRequestException("Permohonan tidak ditemukan.");

            if (!(sourcePermit.LastStatus == KerjaKerukStatus.Finished && sourcePermit.InvalidatedDate == null))
                throw new BadRequestException("Permohonan ini tidak dapat diperpanjang.");

            // validasi ongoing permit
            var ongoingPermitQuery = (IQueryable<KerjaKeruk>)dbContext.Set<KerjaKeruk>();
            ongoingPermitQuery = ongoingPermitQuery.AsNoTracking();
            var ongoingPermit = await ongoingPermitQuery
                .Where(e => e.FkRenewalSourceId == sourcePermit.Id && e.InvalidatedDate == null && e.LastStatus != null)
                .FirstOrDefaultAsync();

            if (ongoingPermit != null)
                throw new BadRequestException("Masih ada permohonan yang sedang berjalan dengan nomor permohonan " + ongoingPermit.Number);

            // validasi tanggal submit perpanjangan
            var maxExtensionDate = sourcePermit.PermitExpiredDate?.AddDays(30).Date.AddDays(1).AddSeconds(-1);
            if (DateTime.Now > maxExtensionDate)
            {
                throw new BadRequestException("Masa berlaku permohonan sudah melewati batas 30 hari");
            }
        }
        else
        {
            var sourcePermitQuery = (IQueryable<KerjaKeruk>)dbContext.Set<KerjaKeruk>();
            sourcePermitQuery = kerjaKerukController.ApplyCompleteQuery(sourcePermitQuery);
            sourcePermitQuery = sourcePermitQuery.AsNoTracking();
            sourcePermit = await sourcePermitQuery
                .FirstOrDefaultAsync(e => e.Id == model.FkRenewalSourceId);
        }

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            if (isSourcePermitChanged)
            {
                // CLONE PERMIT DOCUMENTS
                var modelDocuments = model.Documents.Where(x => x.Type != KerjaKerukDocumentType.DokumenBeritaAcara).ToList();
                foreach (var document in modelDocuments)
                {
                    bool isSourcePermitDocument = sourcePermit?.Documents?.Any(doc => doc.FkUploadId == document.FkUploadId) ?? false;

                    if (document.Upload != null && isSourcePermitDocument)
                    {
                        var uploadClone = await uploadController.CloneAsync(document.Upload);
                        document.FkUploadId = uploadClone.Id;
                    }
                }

                // REMOVE NAVIGATION PROPERTIES
                kerjaKerukController.RemoveNavigationProperties(model);
                kerjaKerukController.RemoveNavigationProperties(sourcePermit);

                #region update
                // scalar data
                permit.BusinessType = sourcePermit.BusinessType;
                permit.KbliId = sourcePermit.KbliId;
                permit.ActivityIssuer = model.ActivityIssuer;
                permit.ActivityDocNumber = model.ActivityDocNumber;
                permit.ActivityDocDate = model.ActivityDocDate;
                permit.PersonInCharge = model.PersonInCharge;
                permit.NauticalChartNumber = sourcePermit.NauticalChartNumber;
                permit.PortType = sourcePermit.PortType;
                permit.PermitType = sourcePermit.PermitType;
                permit.DumpingLocationType = sourcePermit.DumpingLocationType;
                permit.ProjectAddress = sourcePermit.ProjectAddress;

                // navigation
                permit.FkCompanyId = sourcePermit.FkCompanyId;
                permit.FkOwnerId = sourcePermit.FkCompanyId;
                permit.FkRenewalSourceId = sourcePermit.Id;

                // collection
                permit.Documents = modelDocuments;
                permit.Activities = model.Activities;
                permit.Regions = sourcePermit.Regions;
                permit.Equipments = model.Equipments;
                permit.Locations = sourcePermit.Locations;
                permit.Auditors = sourcePermit.Auditors;
                #endregion update
            }
            else
            {
                // REMOVE NAVIGATION PROPERTIES
                kerjaKerukController.RemoveNavigationProperties(model);

                kerjaKerukController.PartialUpdate(permit, model, taskDefinitionId: null);
            }

            // persistent data
            permit.Consideration = sourcePermit.Consideration;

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

    // # generate
    private async Task<(KerjaKerukDocument, KerjaKerukEsignLog)> GenerateDocumentAsync(KerjaKeruk permit, Employee signer, string passphrase)
    {
        var request = mapper.Map<KerjaKerukGeneratePermitRequestDto>(permit);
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

        using (var documentStream = await documentService.GeneratePerpanjanganKerjaKerukPermitAsync(request, 11))
        {
            var fileName = "sertifikat-perpanjangan-kerja-keruk-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
            var signResponse = await documentService.SignAsync(documentStream, new SignDocumentRequestDto
            {
                Path = fileName,
                Nik = signer.Nik,
                Passphrase = passphrase
            });

            var esignLog = new KerjaKerukEsignLog
            {
                LogDate = DateTime.UtcNow,
                Signer = signer.Nik,
                Succeed = string.IsNullOrEmpty(signResponse.Error),
                Message = string.IsNullOrEmpty(signResponse.Error) ? signResponse.Message : signResponse.Error,
                FkEntityId = permit.Id
            };

            if (!string.IsNullOrWhiteSpace(signResponse.Error))
                throw new EsignException<KerjaKerukEsignLog>(esignLog);

            var content = Convert.FromBase64String(signResponse.Base64File);
            using (var ms = new MemoryStream(content))
            {
                uploadController.uploadPath = privateUploadPath;
                var upload = await uploadController.UploadFileAsync(ms, fileName, ms.Length, UploadType.Document);
                var document = new KerjaKerukDocument
                {
                    Type = KerjaKerukDocumentType.SuratIjin,
                    FkEntityId = permit.Id,
                    FkUploadId = upload.Id,
                };

                return (document, esignLog);
            }
        }
    }

    private async Task<KerjaKerukDocument> GenerateInvoiceDocumentAsync(KerjaKeruk permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportInvoiceDto
        {
            PermitNumber = permit.Number,
            LayananType = LayananType.PerpanjanganKerjaKeruk,
            Company = permit.Owner,
            Payment = permit.Payment,
            Billing = billing
        };

        using var documentStream = await documentService.GeneratePerpanjanganKerjaKerukInvoiceAsync(request, 11);
        var fileName = "sertifikat-perpanjangan-kerja-keruk-invoice-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new KerjaKerukDocument
        {
            Type = KerjaKerukDocumentType.Invoice,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task<KerjaKerukDocument> GenerateReceiptDocumentAsync(KerjaKeruk permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportReceiptDto
        {
            Number = permit.Number,
            LayananType = LayananType.PerpanjanganKerjaKeruk,
            Company = permit.Owner,
            Payment = permit.Payment,
            Billing = billing
        };

        using var documentStream = await documentService.GeneratePerpanjanganKerjaKerukReceiptAsync(request, 11);
        var fileName = "sertifikat-perpanjangan-kerja-keruk-receipt-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new KerjaKerukDocument
        {
            Type = KerjaKerukDocumentType.Receipt,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task FinalizePermitAsync(KerjaKeruk permit)
    {
        // invalidate source permit
        #region

        var sourcePermitQuery = (IQueryable<KerjaKeruk>)dbContext.Set<KerjaKeruk>();
        sourcePermitQuery = kerjaKerukController.ApplyCompleteQuery(sourcePermitQuery);
        var sourcePermit = await sourcePermitQuery
            .FirstOrDefaultAsync(e => e.Id == permit.FkRenewalSourceId);

        sourcePermit.Key = sourcePermit.Key ?? Guid.NewGuid().ToString();
        sourcePermit.InvalidatedDate = DateTime.UtcNow;
        permit.Key = sourcePermit.Key;

        dbContext.Update(sourcePermit);

        #endregion

        var trans = layananService.GetTransactionModel(permit, KerjaKerukStatus.Finished);
        permit.LastStatus = KerjaKerukStatus.Finished;

        // MOVE SURAT IJIN FROM PRIVATE TO PUBLIC
        var document = permit.Documents.Where(e => e.Type == KerjaKerukDocumentType.SuratIjin).First();
        var sourcePath = Path.GetDirectoryName(Path.Combine(privateUploadPath, document.Upload.Url));
        var destinationPath = Path.GetDirectoryName(Path.Combine(publicUploadPath, document.Upload.Url));
        await storageService.MoveDirectoryAsync(sourcePath, destinationPath);

        dbContext.Add(trans);
        dbContext.Update(permit);
    }

    // # reject
    private async Task RejectAsync(KerjaKeruk model)
    {
        var fullName = userResolverService.GetFullName();
        var nip = userResolverService.GetNip();

        await CancelAllBillingJobAsync(model);

        var permit = await dbContext.Set<KerjaKeruk>()
            .Where(e => e.Id == model.Id)
            .FirstOrDefaultAsync();

        if (permit != null)
        {
            permit.LastStatus = KerjaKerukStatus.Rejected;
            permit.InvalidatedDate = DateTime.UtcNow;
            dbContext.Update(permit);

            // REMOVE TTE DOCUMENTS
            var permitDocument = await dbContext.Set<KerjaKerukDocument>()
                .Include(e => e.Upload)
                .Where(e => e.FkEntityId == model.Id)
                .Where(e => e.Type == KerjaKerukDocumentType.SuratIjin)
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

    private async Task ReviseAsync(KerjaKeruk model)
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

    private async Task CancelAllBillingJobAsync(KerjaKeruk permit)
    {
        var toBeJobCancelledBillings = await dbContext.Set<KerjaKerukBilling>()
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

    private async Task<KerjaKeruk> GetForValidationByIdAsync(long id)
    {
        return await dbContext.Set<KerjaKeruk>()
            .Include(e => e.Evaluators)
            .Where(e => e.Id == id)
            .Select(e => new KerjaKeruk
            {
                Id = e.Id,
                LastStatus = e.LastStatus,
                FkOwnerId = e.FkOwnerId,
                Evaluators = e.Evaluators.Select(ev => new KerjaKerukEvaluator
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

    protected override Task<IQueryable<KerjaKeruk>> ApplyQueryAsync(IQueryable<KerjaKeruk> query)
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
    protected IQueryable<KerjaKeruk> ApplyCompleteQuery(IQueryable<KerjaKeruk> query)
    {
        query = query
            .Include(e => e.Source)
            .Include(e => e.Auditors).ThenInclude(e => e.Auditor)
            .Include(e => e.Activities).ThenInclude(e => e.Specifications)
            .Include(e => e.Equipments)
            .Include(e => e.Regions).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Locations).ThenInclude(e => e.Areas).ThenInclude(e => e.Coordinates)
            .Include(e => e.Owner)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<KerjaKeruk> ApplyViewQuery(IQueryable<KerjaKeruk> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<KerjaKeruk> ApplyEditQuery(IQueryable<KerjaKeruk> query)
    {
        query = query
            .Include(e => e.Documents)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<KerjaKeruk> ApplyListQuery(IQueryable<KerjaKeruk> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<KerjaKeruk> ApplyTaskListQuery(IQueryable<KerjaKeruk> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<KerjaKeruk> ApplyReportQuery(IQueryable<KerjaKeruk> query)
    {
        query = query
            .Include(e => e.Auditors).ThenInclude(e => e.Auditor)
            .Include(e => e.Company)
            .Include(e => e.Activities).ThenInclude(e => e.Specifications)
            .Include(e => e.Documents)
            .Include(e => e.Evaluators)
            .Include(e => e.Regions).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Locations).ThenInclude(e => e.Areas).ThenInclude(e => e.Coordinates)
            .Include(e => e.Equipments);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<KerjaKeruk> ApplyFeasibleForPermitRoleFilter(IQueryable<KerjaKeruk> query)
    {
        var nib = userResolverService.GetNib();
        var userId = userResolverService.GetNameIdentifier();
        var isAdmin = userResolverService.IsAdministrator();
        var isEvaluator = userResolverService.IsTersusPembangunanEvaluator();

        if (!isAdmin)
        {
            if (!string.IsNullOrWhiteSpace(nib))
                query = query.Where(e => e.FkOwnerId == nib);
        }

        return query;
    }

    protected IQueryable<KerjaKeruk> ApplyRoleFilter(IQueryable<KerjaKeruk> query)
    {
        var nib = userResolverService.GetNib();
        var userId = userResolverService.GetNameIdentifier();
        var isAdmin = userResolverService.IsAdministrator();
        var isEvaluator = userResolverService.IsPerpanjanganKerjaKerukEvaluator();

        if (!string.IsNullOrWhiteSpace(nib))
            query = query.Where(e => e.FkOwnerId == nib);
        else if (!isAdmin)
            query = query.Where(e => e.LastStatus != null);

        if (isEvaluator)
            query = query.Where(e => e.Evaluators.Any(ev => ev.FkEvaluatorId == userId));

        return query;
    }
}
