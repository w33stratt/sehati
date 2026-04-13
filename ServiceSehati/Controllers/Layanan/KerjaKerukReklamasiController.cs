using AutoMapper;
using ServiceSehati.Validators;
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
using Model.Layanan.KerjaKerukReklamasi.Dto;
using Model.Layanan.KerjaKerukReklamasi;
using Model.Oss;
using Model.Report;
using Model.Simponi;
using Newtonsoft.Json;
using ServiceSehati.Data;
using ServiceSehati.Helpers;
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
using ServiceSehati.Mediators;
using ServiceSehati.Security;
using ServiceSehati.Exceptions;
using Model.Layanan.PerpanjanganKerjaKerukReklamasi;

namespace ServiceSehati.Controllers;

// # KKPL (controller), # controller sb
[Produces("application/json")]
[Route("api/v1/keruk-reklamasi/kerja")]
[Authorize(Policy = "Bearer")]
public class KerjaKerukReklamasiController : CrudControllerAsync<KerjaKerukReklamasi, long>
{
    private const string publicUploadPath = "Assets/KerukReklamasi/Public";
    private const string privateUploadPath = "Assets/KerukReklamasi/Private";

    private readonly ILogger<KerjaKerukReklamasiController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly IConfiguration configuration;
    private readonly UserResolverService userResolverService;
    private readonly IDocumentService documentService;
    private readonly IMapper mapper;
    private readonly IMediator mediator;
    private readonly IJobService jobService;
    private readonly IStorageService storageService;

    private readonly SehatiUploadController uploadController;

    private readonly LayananType layananType = LayananType.KerjaKerukReklamasi;
    private readonly ILayananService<KerjaKerukReklamasi, KerjaKerukReklamasiStatus, KerjaKerukReklamasiTransaction, KerjaKerukReklamasiNote> layananService;
    private readonly ILayananPaymentService<KerjaKerukReklamasi, KerjaKerukReklamasiBilling> layananPaymentService;
    private readonly ILayananOssService<KerjaKerukReklamasi> layananOssService;
    private readonly ILayananEvaluatorService<KerjaKerukReklamasi, KerjaKerukReklamasiEvaluator, KerjaKerukReklamasiChecklist> layananEvaluatorService;

    public KerjaKerukReklamasiController(
        SehatiDbContext dbContext,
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
            KerjaKerukReklamasi,
            KerjaKerukReklamasiStatus,
            KerjaKerukReklamasiTransaction,
            KerjaKerukReklamasiNote
            >(layananType);
        layananOssService = layananOssServiceFactory.Create<KerjaKerukReklamasi>(layananType);
        layananPaymentService = layananPaymentServiceFactory.Create<KerjaKerukReklamasi, KerjaKerukReklamasiBilling>(layananType);
        layananEvaluatorService = layananEvaluatorServiceFactory.Create<KerjaKerukReklamasi, KerjaKerukReklamasiEvaluator, KerjaKerukReklamasiChecklist>(layananType);
    }

    
    [Authorize(Policy = SehatiPrivilege.ReadKerjaKerukReklamasi)]
    public override async Task<IList<KerjaKerukReklamasi>> GetAllAsync()
    {
        var query = (IQueryable<KerjaKerukReklamasi>)dbContext.Set<KerjaKerukReklamasi>();
        query = await ApplyQueryAsync(query);
        query = query.Where(e => e.LayananType == LayananType.KerjaKerukReklamasi);
        query = ApplyPageAndSort(query);

        var entities = await query.ToListAsync();
        return entities;
    }

    [Authorize(Policy = SehatiPrivilege.ReadKerjaKerukReklamasi)]
    public override Task<KerjaKerukReklamasi> GetAsync(long id)
    {
        return base.GetAsync(id);
    }

    [Authorize(Policy = SehatiPrivilege.ReadKerjaKerukReklamasi)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    public override async Task<long> PostAsync([FromBody] KerjaKerukReklamasi model)
    {
        throw new NotImplementedException();
    }

    public override async Task<long> PutAsync([FromBody] KerjaKerukReklamasi model)
    {

        KerjaKerukReklamasi permit = await GetPermitForFormAsync(model.Id, taskDefinitionId: null);

        if (permit.ProcessInstanceKey == null)
        {
            var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
            if (!authorizationResult.Succeeded)
                throw new ForbiddenException();
        }

        if (permit.LastStatus == KerjaKerukReklamasiStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == KerjaKerukReklamasiStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        if (permit.ProcessInstanceKey != null)
        {
            var allowUpdate = await IsInstanceOnTasksAsync(permit.ProcessInstanceKey?.ToString(), new List<string>() {
                KerjaKerukReklamasiTask.EvaluatorApproval,
            });

            if (allowUpdate)
            {
                bool isAdmin = userResolverService.IsAdministrator();
                bool isEvaluator = userResolverService.GetRoles().Find(role => role == SehatiRole.KerjaKerukReklamasiEvaluator) != null;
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
        var validator = new UpdateKerjaKerukReklamasiValidator(KerjaKerukReklamasiValidatorType.FormPemohon, validateDocuments: false);
        await validator.ValidateAndThrowAsync(model);
        #endregion


        var permitId = await UpdateAsync(permit, model);
        return permitId;
    }

    public override async Task<long> DeleteAsync(long id)
    {
        throw new NotImplementedException();
    }


    // # submit, # kirim
    [HttpGet("{id}/submit")]
    public async Task<long> SubmitAsync(long id)
    {
        var permit = await dbContext.Set<KerjaKerukReklamasi>()
            .Include(e => e.KerukEquipments)
            .Include(e => e.ReklamasiEquipments)
            .Include(e => e.Activities)
            .Include(e => e.KerukRegions)
            .Include(e => e.ReklamasiRegions)
            .Include(e => e.Owner)
            .Include(e => e.Locations)
            .Where(e => e.Id == id && e.LayananType == layananType)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (permit.ProcessInstanceKey != null)
            throw new BadRequestException("Permohonan ini sudah diajukan.");
        if (permit.LastStatus == KerjaKerukReklamasiStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        // VALIDATION
        #region validation
        var validator = new UpdateKerjaKerukReklamasiValidator(KerjaKerukReklamasiValidatorType.FormPemohon, validateDocuments: false);
        await validator.ValidateAndThrowAsync(permit);
        #endregion


        IProcessInstanceResponse response = null;

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            string kodeSatker = SehatiCommon.DirektoratKepelabuhananSatkerCode;
            bool isPermit = false;

            permit.Number = string.IsNullOrWhiteSpace(permit.Number)
                ? await layananService.GetNumberAsync(LayananType.KerjaKerukReklamasi, kodeSatker, isPermit)
                : permit.Number;

            var variables = new Dictionary<string, object>
            {
                { "id", id },
                { "type", LayananType.KerjaKerukReklamasi },
                { "number", permit.Number },
                { "oss_license_id", permit.OssLicenseId },
                { "nib", permit.FkCompanyId },
            };

            response = await layananService.StartWorkflowInstance(SehatiBpmn.KerjaKerukReklamasi, JsonConvert.SerializeObject(variables));

            permit.PermitNumber = null;
            permit.SubmissionDate = DateTime.UtcNow;
            permit.ProcessInstanceKey = response.ProcessInstanceKey;
            permit.ProcessInstanceVersion = response.Version;
            permit.LastStatus = KerjaKerukReklamasiStatus.Submitted;

            // ASSIGN EVALUATOR
            var evaluator = await dbContext.Set<KerjaKerukReklamasiEvaluator>()
                .Include(e => e.Evaluator).ThenInclude(e => e.Employee)
                .Where(e => e.FkEntityId == id)
                .FirstOrDefaultAsync();

            SehatiUser evaluatorUser = evaluator?.Evaluator;
            if (evaluator == null)
            {
                evaluatorUser = await layananEvaluatorService.GetLeastTaskedEvaluatorAsync(SehatiRole.KerjaKerukReklamasiEvaluator, 14);
                if (evaluatorUser == null)
                    throw new BadRequestException("Tidak ada evaluator aktif.");
                evaluator = new KerjaKerukReklamasiEvaluator { FkEntityId = permit.Id, FkEvaluatorId = evaluatorUser.Id };
                await layananService.UpdateVariablesAsync(permit.ProcessInstanceKey.Value, JsonConvert.SerializeObject(new { evaluator_user_ids = new List<string> { evaluatorUser.Id } }));
                dbContext.Add(evaluator);
            }

            var trans = layananService.GetTransactionModel(permit, KerjaKerukReklamasiStatus.Submitted);

            dbContext.Add(trans);
            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            _ = layananOssService.SendLicenseStatusAsync(permit, permit.FkCompanyId, evaluatorUser.Employee.Nip, evaluatorUser.Employee.Name, OssLicenseStatus.Submit);
            await mediator.Publish(new LayananSubmittedEvent { Number = permit.Number, LayananType = layananType, Company = permit.Owner });
            await mediator.Publish(new KerjaKerukReklamasiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukReklamasiStatus.AuditDateAssigned });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, LayananType = layananType, ApplicantId = permit.FkOwnerId, Status = ((int)KerjaKerukReklamasiStatus.Submitted).ToString() });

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
    public async Task<IList<KerjaKerukReklamasiNote>> GetAllNotesAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageKerjaKerukReklamasiRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var nib = userResolverService.GetNib();
        return await layananService.GetAllNotesAsync(id, nib == null ? null : true);
    }

    [HttpPost("{id}/note")]
    public async Task<KerjaKerukReklamasiNote> CreateNoteAsync(long id, [FromBody] KerjaKerukReklamasiNote model)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageKerjaKerukReklamasiRequirement());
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
        var permitQuery = (IQueryable<KerjaKerukReklamasi>)dbContext.Set<KerjaKerukReklamasi>();
        permitQuery = ApplyReportQuery(permitQuery);
        permitQuery = permitQuery.AsNoTracking();
        var permit = await permitQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageKerjaKerukReklamasiInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var requestDto = mapper.Map<KerjaKerukReklamasiGeneratePermitRequestDto>(permit);

        // report data
        requestDto.PermitDate = null;

        var documentStream = await documentService.GenerateKerjaKerukReklamasiPermitAsync(requestDto, 11);
        return new FileStreamResult(documentStream, "application/pdf");
    }

    [HttpGet("{id}/transaction/last")]
    public async Task<KerjaKerukReklamasiTransaction> GetLastTransactionAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageKerjaKerukReklamasiRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var statuses = GetQueryStrings<int>("st");
        var transaction = await dbContext.Set<KerjaKerukReklamasiTransaction>()
            .Where(e => e.FkEntityId == id && statuses.Contains((int)e.Status))
            .OrderByDescending(e => e.Id)
            .AsNoTracking()
            .FirstOrDefaultAsync();

        return transaction;
    }

    [HttpPost("{id}/assign-evaluator")]
    [Authorize(Policy = SehatiRole.KerjaKerukReklamasiCoordinator)]
    public async Task<IActionResult> AssignEvaluatorAsync(long id, [FromBody] AssignEvaluatorDto model)
    {
        var permit = await dbContext.Set<KerjaKerukReklamasi>().Where(e => e.Id == id)
            .Select(e => new KerjaKerukReklamasi()
            {
                ProcessInstanceKey = e.ProcessInstanceKey,
                LastStatus = e.LastStatus,
            })
            .FirstAsync();
        var processInstanceKey = permit?.ProcessInstanceKey;

        if (model.EmployeeUserIds.Count == 0)
            throw new BadRequestException("Harap lengkapi evaluator.");

        if (permit.LastStatus == KerjaKerukReklamasiStatus.Revised || permit.LastStatus == KerjaKerukReklamasiStatus.Submitted || permit.LastStatus == KerjaKerukReklamasiStatus.AuditDateAssigned)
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
    [Authorize(Policy = SehatiPrivilege.ReadKerjaKerukReklamasi)]
    public async Task<Upload> UploadFileAsync([FromForm] UploadFileDto model)
    {
        var upload = await uploadController.UploadFileAsync(model, "application/pdf");
        return upload;
    }

    [HttpGet("download/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    [Authorize(Policy = SehatiPrivilege.ReadKerjaKerukReklamasi)]
    public async Task<FileStreamResult> DownloadAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }

    [HttpGet("download/private/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    [NotGenerated]
    [Authorize(Policy = SehatiPrivilege.ReadKerjaKerukReklamasiInternal)]
    public async Task<FileStreamResult> DownloadPrivateAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        uploadController.uploadPath = privateUploadPath;
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }

    [HttpGet("mock")]
    public async Task MockAsync()
    {
        var layananCode = await dbContext.Set<LayananCode>().FirstAsync(e => e.Type == LayananType.KerjaKerukReklamasi);
        var receiveNibData = await MockDataHelper.MockOssRequestAsync(layananCode);
        receiveNibData.Data.Nib = userResolverService.GetNib() ?? "9120309310613";
        await layananOssService.ReceiveNibAsync(receiveNibData);
    }

    // # checklist
    [HttpGet("{id}/checklist")]
    public async Task<List<KerjaKerukReklamasiChecklist>> GetAllChecklistsAsync(long id)
    {
        return await layananEvaluatorService.GetAllChecklistsAsync(id);
    }

    [HttpPost("{id}/checklist")]
    public async Task<IActionResult> UpdateChecklistsAsync(long id, [FromBody] List<KerjaKerukReklamasiChecklist> checklists)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageKerjaKerukReklamasiInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await layananEvaluatorService.UpdateChecklistsAsync(id, layananType, checklists);
        return Ok(new RequestResult() { Message = "Success" });
    }

    // # expired
    [HttpPost("{id}/expired-months")]
    [Authorize(Policy = SehatiRole.KerjaKerukReklamasiEvaluator)]
    public async Task<IActionResult> UpdateExpiredMonthsAsync(long id, [FromBody] int? permitExpiredMonths)
    {
        throw new NotImplementedException();

        var permit = await dbContext.Set<KerjaKerukReklamasi>().FirstAsync(e => e.Id == id);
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
    [Authorize(Policy = SehatiRole.KerjaKerukReklamasiEvaluator)]
    public async Task<IActionResult> UpdateExpiredDurationAsync(long id, [FromBody] PermitExpiredDurationDto model)
    {
        var permit = await dbContext.Set<KerjaKerukReklamasi>().FirstAsync(e => e.Id == id);
        bool hasChanges = false;
        var taskDefinitionId = KerjaKerukReklamasiTask.EvaluatorApproval;

        // VALIDATE
        #region validationn
        if (permit.LastStatus == KerjaKerukReklamasiStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == KerjaKerukReklamasiStatus.Rejected)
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
    [Authorize(Policy = SehatiRole.KerjaKerukReklamasiEvaluator)]
    public async Task<PaginatedResult<KerjaKerukReklamasi>> GetAllAssignAuditDateTasksAsync()
    {
        Queries["taskDefinitionId"] = KerjaKerukReklamasiTask.AssignAuditDate;
        var result = await GetAllByTaskAsync();
        return result;
    }

    // # evaluator
    [HttpGet("task/evaluator/approval")]
    [Authorize(Policy = SehatiRole.KerjaKerukReklamasiEvaluator)]
    public async Task<PaginatedResult<KerjaKerukReklamasi>> GetAllEvaluatorApprovalTasksAsync()
    {
        var isAdmin = userResolverService.IsAdministrator();
        var userId = userResolverService.GetNameIdentifier();
        List<string> evaluatorUserIds = isAdmin ? null : [userId];

        Queries["taskDefinitionId"] = KerjaKerukReklamasiTask.EvaluatorApproval;
        var result = await GetAllByTaskAsync(evaluatorUserIds);
        return result;
    }

    [HttpGet("task/coordinator/approval")]
    [Authorize(Policy = SehatiRole.KerjaKerukReklamasiCoordinator)]
    public async Task<PaginatedResult<KerjaKerukReklamasi>> GetAllCoordinatorApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = KerjaKerukReklamasiTask.CoordinatorApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kasubdit/approval")]
    [Authorize(Policy = SehatiRole.KerjaKerukReklamasiKasubdit)]
    public async Task<PaginatedResult<KerjaKerukReklamasi>> GetAllKasubditApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = KerjaKerukReklamasiTask.KasubditApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/direktur/approval")]
    [Authorize(Policy = SehatiRole.KerjaKerukReklamasiDirektur)]
    public async Task<PaginatedResult<KerjaKerukReklamasi>> GetAllDirekturApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = KerjaKerukReklamasiTask.DirekturApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kabag-hukum/approval")]
    [Authorize(Policy = SehatiRole.KabagHukumHubla)]
    public async Task<PaginatedResult<KerjaKerukReklamasi>> GetAllKabagHukumApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = KerjaKerukReklamasiTask.KabagHukumApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/sesdit/approval")]
    [Authorize(Policy = SehatiRole.SesditHubla)]
    public async Task<PaginatedResult<KerjaKerukReklamasi>> GetAllSesditApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = KerjaKerukReklamasiTask.SesditApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    // # dirjen
    [HttpGet("task/dirjen/approval")]
    [Authorize(Policy = SehatiRole.DirjenHubla)]
    public async Task<PaginatedResult<KerjaKerukReklamasi>> GetAllDirjenApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = KerjaKerukReklamasiTask.DirjenApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    // # audit (assign), # assign audit
    [HttpPost("{id}/assign-audit-date")]
    [Authorize(Policy = SehatiRole.KerjaKerukReklamasiEvaluator)]
    public async Task<IActionResult> AssignAuditDateAsync(long id, [FromBody] AssignAuditDateDto model)
    {
        var taskDefinitionId = KerjaKerukReklamasiTask.AssignAuditDate;
        KerjaKerukReklamasi permit = await GetPermitForFormAsync(id, taskDefinitionId);


        // validate

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageKerjaKerukReklamasiInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        bool allowFormUpdate = await IsInstanceOnTaskAsync(permit.ProcessInstanceKey?.ToString(), taskDefinitionId);

        if (!allowFormUpdate)
            throw new ForbiddenException();
        if (permit.LastStatus == KerjaKerukReklamasiStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == KerjaKerukReklamasiStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");


        permit.AuditDate = DateHelper.GetUtcToday(model.Date);
        dbContext.Update(permit);
        await dbContext.SaveChangesAsync();

        return Ok(new RequestResult() { Message = "Success" });
    }

    // # approve audit
    [HttpPost("{id}/approve-audit-date")]
    [Authorize(Policy = SehatiRole.KerjaKerukReklamasiEvaluator)]
    public async Task<IActionResult> ApproveAuditDateAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<KerjaKerukReklamasi>()
            .Include(e => e.Evaluators)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageKerjaKerukReklamasiInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), KerjaKerukReklamasiTask.AssignAuditDate);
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
            var defaultStatus = KerjaKerukReklamasiStatus.AuditDateAssigned;
    
            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, ReviseAsync, RejectAsync);
            await transaction.CommitAsync();

            await mediator.Publish(new KerjaKerukReklamasiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukReklamasiStatus.ApprovedByEvaluator, ApprovalStatus = model.Status });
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
    [Authorize(Policy = SehatiRole.KerjaKerukReklamasiEvaluator)]
    public async Task<IActionResult> ApproveEvaluatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<KerjaKerukReklamasi>()
            .Include(e => e.Evaluators)
            .Include(e => e.Checklists)
            .Include(e => e.Documents.Where(x => x.Type == KerjaKerukReklamasiDocumentType.DokumenBeritaAcaraHasilAudit))
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageKerjaKerukReklamasiInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), KerjaKerukReklamasiTask.EvaluatorApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        await ValidateEvaluatorApproval(permit, model);

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = KerjaKerukReklamasiStatus.ApprovedByEvaluator;

            var isRevision = await dbContext.Set<KerjaKerukReklamasiTransaction>()
               .Where(e => e.Status == KerjaKerukReklamasiStatus.ReturnedByDirjen || e.Status == KerjaKerukReklamasiStatus.ReturnedByKabagHukum || e.Status == KerjaKerukReklamasiStatus.ReturnedBySesdit)
               .Where(e => e.FkEntityId == id)
               .AnyAsync();
            var nextStatusNumber = isRevision ? (int)KerjaKerukReklamasiStatus.ApprovedByKabagHukum : (int)KerjaKerukReklamasiStatus.ApprovedByCoordinator;

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "is_revision", Value = JsonConvert.SerializeObject(isRevision) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, ReviseAsync, RejectAsync, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new KerjaKerukReklamasiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = nextStatusNumber, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [NonAction]
    [NotGenerated]
    public async Task ValidateEvaluatorApproval(KerjaKerukReklamasi permit, ApproveTaskDto approveTaskDto)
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
        {
            var validatorType = permit.LayananType == LayananType.KerjaKerukReklamasi ? KerjaKerukReklamasiValidatorType.FormSertifikatStandar : KerjaKerukReklamasiValidatorType.PerpanjanganFormSertifikatStandar;
            var validator = new UpdateKerjaKerukReklamasiValidator(validatorType, validateDocuments: true);

            try
            {
                await validator.ValidateAndThrowAsync(permit);
            }
            catch (Exception)
            {
                throw new BadRequestException("Harap lengkapi Informasi Sertifikat Standar.");
            }
        }
        {
            /*if (permit.Documents.Find(e => e.Type == KerjaKerukReklamasiDocumentType.DokumenBeritaAcaraHasilAudit) == null ||
                string.IsNullOrEmpty(permit.PersonInCharge) ||
                string.IsNullOrEmpty(permit.Consideration) ||
                string.IsNullOrEmpty(permit.OtherTechnicalData)
                )
                throw new BadRequestException("Harap lengkapi Informasi Sertifikat Standar.");*/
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

    // # form evaluator
    [HttpPost("{id}/evaluator/form")]
    [Authorize(Policy = SehatiRole.KerjaKerukReklamasiEvaluator)]
    public async Task<IActionResult> UpdateEvaluatorFormAsync(long id, [FromBody] KerjaKerukReklamasi model)
    {
        var taskDefinitionId = KerjaKerukReklamasiTask.EvaluatorApproval;
        KerjaKerukReklamasi permit = await GetPermitForFormAsync(id, taskDefinitionId);


        // validate

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageKerjaKerukReklamasiInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        bool allowFormUpdate = await IsInstanceOnTaskAsync(permit.ProcessInstanceKey?.ToString(), taskDefinitionId);

        if (!allowFormUpdate)
            throw new ForbiddenException();
        if (permit.LastStatus == KerjaKerukReklamasiStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == KerjaKerukReklamasiStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        var validator = new UpdateKerjaKerukReklamasiValidator(KerjaKerukReklamasiValidatorType.FormSertifikatStandar, validateDocuments: true);
        await validator.ValidateAndThrowAsync(model);


        PartialUpdate(permit, model, taskDefinitionId);
        dbContext.Update(permit);
        await dbContext.SaveChangesAsync();

        return Ok(new RequestResult() { Message = "Success" });
    }

    // # approve coordinator
    [HttpPost("{id}/coordinator/approve")]
    [Authorize(Policy = SehatiRole.KerjaKerukReklamasiCoordinator)]
    public async Task<IActionResult> ApproveCoordinatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status != ApprovalStatus.Approve && model.Status != ApprovalStatus.Return)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<KerjaKerukReklamasi>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), KerjaKerukReklamasiTask.CoordinatorApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = KerjaKerukReklamasiStatus.ApprovedByCoordinator;
            var returnStatus = KerjaKerukReklamasiStatus.ReturnedByCoordinator;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_coordinator", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new KerjaKerukReklamasiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukReklamasiStatus.ApprovedByKasubdit, ApprovalStatus = model.Status });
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
    [Authorize(Policy = SehatiRole.KerjaKerukReklamasiKasubdit)]
    public async Task<IActionResult> ApproveKasubditAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status != ApprovalStatus.Approve && model.Status != ApprovalStatus.Return)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<KerjaKerukReklamasi>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), KerjaKerukReklamasiTask.KasubditApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = KerjaKerukReklamasiStatus.ApprovedByKasubdit;
            var returnStatus = KerjaKerukReklamasiStatus.ReturnedByKasubdit;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_kasubdit", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new KerjaKerukReklamasiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukReklamasiStatus.ApprovedByDirektur, ApprovalStatus = model.Status });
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
    [Authorize(Policy = SehatiRole.KerjaKerukReklamasiDirektur)]
    public async Task<IActionResult> ApproveDirekturAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status != ApprovalStatus.Approve && model.Status != ApprovalStatus.Return)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<KerjaKerukReklamasi>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), KerjaKerukReklamasiTask.DirekturApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = KerjaKerukReklamasiStatus.ApprovedByDirektur;
            var returnStatus = KerjaKerukReklamasiStatus.ReturnedByDirektur;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_direktur", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new KerjaKerukReklamasiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukReklamasiStatus.ApprovedByKabagHukum, ApprovalStatus = model.Status });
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

        var permit = await dbContext.Set<KerjaKerukReklamasi>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), KerjaKerukReklamasiTask.KabagHukumApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = KerjaKerukReklamasiStatus.ApprovedByKabagHukum;
            var returnStatus = KerjaKerukReklamasiStatus.ReturnedByKabagHukum;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_kabag_hukum", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new KerjaKerukReklamasiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukReklamasiStatus.ApprovedBySesdit, ApprovalStatus = model.Status });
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

        var permit = await dbContext.Set<KerjaKerukReklamasi>()
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .FirstAsync();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), KerjaKerukReklamasiTask.SesditApproval);
        if (!authorizeCompleteTask)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = KerjaKerukReklamasiStatus.ApprovedBySesdit;
            var returnStatus = KerjaKerukReklamasiStatus.ReturnedBySesdit;
            List<VariableInputDto> variables = [
                new() { Name = "is_approved_sesdit", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new KerjaKerukReklamasiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukReklamasiStatus.ApprovedByDirjen, ApprovalStatus = model.Status });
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

        var permitQuery = (IQueryable<KerjaKerukReklamasi>)dbContext.Set<KerjaKerukReklamasi>();
        permitQuery = ApplyReportQuery(permitQuery);
        permitQuery = permitQuery
            .Include(e => e.Checklists)
            .Where(e => e.Id == id);

        var permit = await permitQuery.FirstAsync();

        bool authorizeCompleteTask = await layananService.AuthorizeComplete(model.TaskId, permit.ProcessInstanceKey.Value.ToString(), KerjaKerukReklamasiTask.DirjenApproval);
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
            var defaultStatus = KerjaKerukReklamasiStatus.ApprovedByDirjen;
            var returnStatus = KerjaKerukReklamasiStatus.ReturnedByDirjen;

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

            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });
            if (model.Status == ApprovalStatus.Return)
            {
                await mediator.Publish(new KerjaKerukReklamasiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)KerjaKerukReklamasiStatus.ApprovedByEvaluator, ApprovalStatus = model.Status });
            }

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (EsignException<KerjaKerukReklamasiEsignLog> ex)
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

        var permit = await dbContext.Set<KerjaKerukReklamasi>()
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

                var billing = new KerjaKerukReklamasiBilling
                {
                    FkBillingId = simponiBilling.Id,
                    FkEntityId = permit.Id
                };

                var trans = layananService.GetTransactionModel(permit, KerjaKerukReklamasiStatus.BillingGenerated);
                permit.LastStatus = KerjaKerukReklamasiStatus.BillingGenerated;

                dbContext.Add(trans);
                dbContext.Add(billing);
                dbContext.Update(permit);
                await dbContext.SaveChangesAsync();

                await jobService.CheckBillingStatusWithRetryAsync(new CheckBillingStatusJobDto
                {
                    LayananType = LayananType.KerjaKerukReklamasi,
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
                await layananService.SendMessageAsync(KerjaKerukReklamasiTask.PaidMessage, id.ToString(),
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
            await layananService.SendMessageAsync(KerjaKerukReklamasiTask.PaidMessage, id.ToString(),
                JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = true })
            );
        }
        else
        {
            var unpaidAutomaticBillings = await dbContext.Set<KerjaKerukReklamasiBilling>()
                .Include(e => e.Billing)
                .Where(e => e.FkEntityId == id)
                .Where(e => e.Billing.IsManual == false && e.Billing.PaidDate == null && e.Billing.JobCancellationDate == null)
                .AsNoTracking()
                .ToListAsync();

            if (unpaidAutomaticBillings.Count < 2)
                await layananService.SendMessageAsync(KerjaKerukReklamasiTask.PaidMessage, id.ToString(),
                    JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = false })
                );
        }

        return Ok(new RequestResult() { Message = "Success" });
    }

    // # invoice
    [HttpGet("{id}/invoice/generate")]
    public async Task<long> GenerateInvoiceAsync(long id)
    {
        var permit = await dbContext.Set<KerjaKerukReklamasi>()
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
            var trans = layananService.GetTransactionModel(permit, KerjaKerukReklamasiStatus.InvoiceGenerated);
            permit.LastStatus = KerjaKerukReklamasiStatus.InvoiceGenerated;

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
        var permit = await dbContext.Set<KerjaKerukReklamasi>()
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

            var permitDocument = permit.Documents.First(e => e.Type == KerjaKerukReklamasiDocumentType.SuratIjin);
            var fileUrl = configuration["Host"] + "/api/v1/keruk-reklamasi/kerja/download/private/" + permitDocument.Upload.Url;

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


    // # get for form
    [NonAction]
    [NotGenerated]
    public async Task<KerjaKerukReklamasi> GetPermitForFormAsync(long id, string taskDefinitionId)
    {
        var permitQuery = (IQueryable<KerjaKerukReklamasi>)dbContext.Set<KerjaKerukReklamasi>();

        // select item for partial update

        switch (taskDefinitionId)
        {
            case KerjaKerukReklamasiTask.AssignAuditDate:
            case PerpanjanganKerjaKerukReklamasiTask.AssignAuditDate:
                break;
            case KerjaKerukReklamasiTask.EvaluatorApproval:
            case PerpanjanganKerjaKerukReklamasiTask.EvaluatorApproval:
                permitQuery = permitQuery
                    .Include(e => e.Documents.Where(d => d.Type == KerjaKerukReklamasiDocumentType.DokumenBeritaAcaraHasilAudit));
                break;
            default:
                permitQuery = permitQuery
                    .Include(e => e.KerukRegions)
                    .Include(e => e.KerukEquipments)
                    .Include(e => e.ReklamasiRegions)
                    .Include(e => e.ReklamasiEquipments)
                    .Include(e => e.Activities).ThenInclude(e => e.Specifications)
                    .Include(e => e.Locations).ThenInclude(e => e.Areas).ThenInclude(e => e.Coordinates)
                    .Include(e => e.Documents.Where(d => d.Type != KerjaKerukReklamasiDocumentType.DokumenBeritaAcaraHasilAudit))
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
    [NonAction]
    [NotGenerated]
    public void PartialUpdate(KerjaKerukReklamasi permit, KerjaKerukReklamasi model, string taskDefinitionId)
    {
        switch (taskDefinitionId)
        {
            case KerjaKerukReklamasiTask.EvaluatorApproval:
            case PerpanjanganKerjaKerukReklamasiTask.EvaluatorApproval:
                {
                    var documents = model.Documents.Where(x => x.Type == KerjaKerukReklamasiDocumentType.DokumenBeritaAcaraHasilAudit);

                    // update collection data
                    dbContext.RemoveRange(permit.Documents);
                    permit.Documents.AddRange(documents);

                    permit.Consideration = model.Consideration;
                    permit.OtherTechnicalData = model.OtherTechnicalData;

                    if (permit.LayananType == LayananType.PerpanjanganKerjaKerukReklamasi)
                    {
                        permit.JustificationReasons = model.JustificationReasons;
                    }
                    else
                    {
                        permit.PersonInCharge = model.PersonInCharge;
                    }
                }
                break;
            default:
                {
                    var documents = model.Documents.Where(x => x.Type != KerjaKerukReklamasiDocumentType.DokumenBeritaAcaraHasilAudit);

                    // update collection data
                    dbContext.RemoveRange(permit.Documents);
                    dbContext.RemoveRange(permit.KerukEquipments);
                    dbContext.RemoveRange(permit.ReklamasiEquipments);

                    permit.Documents.AddRange(documents);
                    permit.KerukEquipments.AddRange(model.KerukEquipments);
                    permit.ReklamasiEquipments.AddRange(model.ReklamasiEquipments);

                    // update scalar data
                    permit.ActivityIssuer = model.ActivityIssuer;
                    permit.ActivityDocNumber = model.ActivityDocNumber;
                    permit.ActivityDocDate = model.ActivityDocDate;

                    permit.PersonInCharge = model.PersonInCharge;
                    permit.BusinessType = model.BusinessType;
                    permit.DumpingLocationType = model.DumpingLocationType;
                    permit.DredgingLocationType = model.DredgingLocationType;
                    permit.InitialDesignDepth = model.InitialDesignDepth;
                    permit.FinalDesignDepth = model.FinalDesignDepth;
                    permit.KerukProjectAddress = model.KerukProjectAddress;
                    permit.ReklamasiProjectAddress = model.ReklamasiProjectAddress;
                    permit.KbliId = model.KbliId;

                    // update entity data
                    permit.FkOwnerId = model.FkCompanyId;

                    if (permit.LayananType == LayananType.PerpanjanganKerjaKerukReklamasi)
                    {
                        permit.PermitExtensionExpiredDate = model.PermitExtensionExpiredDate;
                        permit.RemainingWaterReclamationArea = model.RemainingWaterReclamationArea;
                        permit.RemainingReclamationMaterialVolume = model.RemainingReclamationMaterialVolume;
                        permit.RemainingDredgingVolume = model.RemainingDredgingVolume;
                        permit.InitialDredgingVolume = model.InitialDredgingVolume;
                    }

                    bool isUpdateConditionalFields = (
                        permit.LayananType != LayananType.PerpanjanganKerjaKerukReklamasi) ||
                        (
                            permit.LayananType == LayananType.PerpanjanganKerjaKerukReklamasi &&
                            !(permit.LastStatus == KerjaKerukReklamasiStatus.Revised || permit.LastStatus == null)
                        );

                    if (permit.LayananType == LayananType.PerpanjanganKerjaKerukReklamasi && (permit.LastStatus == KerjaKerukReklamasiStatus.Revised || permit.LastStatus == null))
                    {
                        dbContext.RemoveRange(permit.Activities);
                        permit.Activities.AddRange(model.Activities);
                    }

                    if (isUpdateConditionalFields)
                    {
                        dbContext.RemoveRange(permit.Locations);
                        dbContext.RemoveRange(permit.KerukRegions);
                        dbContext.RemoveRange(permit.ReklamasiRegions);
                        dbContext.RemoveRange(permit.Auditors);
                        dbContext.RemoveRange(permit.Activities);

                        permit.Locations.AddRange(model.Locations);
                        permit.KerukRegions.AddRange(model.KerukRegions);
                        permit.ReklamasiRegions.AddRange(model.ReklamasiRegions);
                        permit.Auditors.AddRange(model.Auditors);
                        permit.Activities.AddRange(model.Activities);


                        permit.PortType = model.PortType;
                        permit.PermitType = model.PermitType;
                        permit.DumpingLocationType = model.DumpingLocationType;
                        permit.NauticalChartNumber = model.NauticalChartNumber;
                        permit.TotalVolume = model.TotalVolume;
                        permit.WaterReclamationArea = model.WaterReclamationArea;
                    }

                }
                break;
        }
    }


    private async Task<PaginatedResult<KerjaKerukReklamasi>> GetAllByTaskAsync(List<string> evaluatorUserIds = null)
    {
        Queries["state"] = TaskState.Created;
        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        var processInstanceKeys = tasks.Select(e => long.Parse(e.ProcessInstanceKey)).ToList();

        var query = (IQueryable<KerjaKerukReklamasi>)dbContext.Set<KerjaKerukReklamasi>();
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

        return new PaginatedResult<KerjaKerukReklamasi> { Entities = entities, Count = tasks.Count };
    }
    
    // # update
    private async Task<long> UpdateAsync(KerjaKerukReklamasi permit, KerjaKerukReklamasi model)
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

    // # generate
    private async Task<(KerjaKerukReklamasiDocument, KerjaKerukReklamasiEsignLog)> GenerateDocumentAsync(KerjaKerukReklamasi permit, Employee signer, string passphrase)
    {
        var request = mapper.Map<KerjaKerukReklamasiGeneratePermitRequestDto>(permit);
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

        using (var documentStream = await documentService.GenerateKerjaKerukReklamasiPermitAsync(request, 11))
        {
            var fileName = "persetujuan-pekerjaan-pengerukan-dan-reklamasi-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
            var signResponse = await documentService.SignAsync(documentStream, new SignDocumentRequestDto
            {
                Path = fileName,
                Nik = signer.Nik,
                Passphrase = passphrase
            });

            var esignLog = new KerjaKerukReklamasiEsignLog
            {
                LogDate = DateTime.UtcNow,
                Signer = signer.Nik,
                Succeed = string.IsNullOrEmpty(signResponse.Error),
                Message = string.IsNullOrEmpty(signResponse.Error) ? signResponse.Message : signResponse.Error,
                FkEntityId = permit.Id
            };

            if (!string.IsNullOrWhiteSpace(signResponse.Error))
                throw new EsignException<KerjaKerukReklamasiEsignLog>(esignLog);

            var content = Convert.FromBase64String(signResponse.Base64File);
            using (var ms = new MemoryStream(content))
            {
                uploadController.uploadPath = privateUploadPath;
                var upload = await uploadController.UploadFileAsync(ms, fileName, ms.Length, UploadType.Document);
                var document = new KerjaKerukReklamasiDocument
                {
                    Type = KerjaKerukReklamasiDocumentType.SuratIjin,
                    FkEntityId = permit.Id,
                    FkUploadId = upload.Id,
                };

                return (document, esignLog);
            }
        }
    }

    private async Task<KerjaKerukReklamasiDocument> GenerateInvoiceDocumentAsync(KerjaKerukReklamasi permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportInvoiceDto
        {
            PermitNumber = permit.Number,
            LayananType = LayananType.KerjaKerukReklamasi,
            Company = permit.Owner,
            Payment = permit.Payment,
            Billing = billing
        };

        using var documentStream = await documentService.GenerateKerjaKerukReklamasiInvoiceAsync(request, 11);
        var fileName = "persetujuan-pekerjaan-pengerukan-dan-reklamasi-invoice-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new KerjaKerukReklamasiDocument
        {
            Type = KerjaKerukReklamasiDocumentType.Invoice,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task<KerjaKerukReklamasiDocument> GenerateReceiptDocumentAsync(KerjaKerukReklamasi permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        var request = new ReportReceiptDto
        {
            Number = permit.Number,
            LayananType = LayananType.KerjaKerukReklamasi,
            Company = permit.Owner,
            Payment = permit.Payment,
            Billing = billing
        };

        using var documentStream = await documentService.GenerateKerjaKerukReklamasiReceiptAsync(request, 11);
        var fileName = "persetujuan-pekerjaan-pengerukan-dan-reklamasi-receipt-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new KerjaKerukReklamasiDocument
        {
            Type = KerjaKerukReklamasiDocumentType.Receipt,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }
    
    private async Task FinalizePermitAsync(KerjaKerukReklamasi permit)
    {
        var trans = layananService.GetTransactionModel(permit, KerjaKerukReklamasiStatus.Finished);
        permit.LastStatus = KerjaKerukReklamasiStatus.Finished;

        // MOVE SURAT IJIN FROM PRIVATE TO PUBLIC
        var document = permit.Documents.Where(e => e.Type == KerjaKerukReklamasiDocumentType.SuratIjin).First();
        var sourcePath = Path.GetDirectoryName(Path.Combine(privateUploadPath, document.Upload.Url));
        var destinationPath = Path.GetDirectoryName(Path.Combine(publicUploadPath, document.Upload.Url));
        await storageService.MoveDirectoryAsync(sourcePath, destinationPath);

        dbContext.Add(trans);
        dbContext.Update(permit);
    }

    private async Task RejectAsync(KerjaKerukReklamasi model)
    {

        var fullName = userResolverService.GetFullName();
        var nip = userResolverService.GetNip();

        await CancelAllBillingJobAsync(model);

        var permit = await dbContext.Set<KerjaKerukReklamasi>()
            .Where(e => e.Id== model.Id)
            .FirstOrDefaultAsync();

        if (permit != null)
        {
            permit.LastStatus = KerjaKerukReklamasiStatus.Rejected;
            permit.InvalidatedDate = DateTime.UtcNow;
            dbContext.Update(permit);

            // REMOVE TTE DOCUMENTS
            var permitDocument = await dbContext.Set<KerjaKerukReklamasiDocument>()
                .Include(e => e.Upload)
                .Where(e => e.FkEntityId == model.Id)
                .Where(e => e.Type == KerjaKerukReklamasiDocumentType.SuratIjin)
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

    private async Task ReviseAsync(KerjaKerukReklamasi model)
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

    private async Task CancelAllBillingJobAsync(KerjaKerukReklamasi permit)
    {
        var toBeJobCancelledBillings = await dbContext.Set<KerjaKerukReklamasiBilling>()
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

    private async Task<KerjaKerukReklamasi> GetForValidationByIdAsync(long id)
    {
        return await dbContext.Set<KerjaKerukReklamasi>()
            .Include(e => e.Evaluators)
            .Where(e => e.Id == id)
            .Select(e => new KerjaKerukReklamasi
            {
                Id = e.Id,
                LastStatus = e.LastStatus,
                FkOwnerId = e.FkOwnerId,
                Evaluators = e.Evaluators.Select(ev => new KerjaKerukReklamasiEvaluator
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

    [NonAction]
    [NotGenerated]
    public void RemoveNavigationProperties(KerjaKerukReklamasi model)
    {
        model.Company = null;
        model.Owner = null;
        model.Port = null;
        model.Source = null;
        model.ProjectRegion = null;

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

        // activities
        foreach (var item in model.Activities)
        {
            if (!(item.DredgingLocationType == DredgingLocationType.AreaLainnya || item.DredgingLocationType == DredgingLocationType.Kolam))
            {
                item.Description = null;
            }

            item.Id = 0;
            item.Entity = null;
            item.FkEntityId = 0;

            foreach (var itemSpecification in item.Specifications)
            {
                itemSpecification.Id = 0;
                itemSpecification.Entity = item;
                itemSpecification.FkEntityId = 0;
            }
        }

        // regions (keruk)
        foreach (var item in model.KerukRegions)
        {
            item.Id = 0;
            item.Entity = null;
            item.FkEntityId = 0;
            item.Region = null;
        }

        // regions (reklamasi)
        foreach (var item in model.ReklamasiRegions)
        {
            item.Id = 0;
            item.Entity = null;
            item.FkEntityId = 0;
            item.Region = null;
        }

        // equipments (keruk)
        foreach (var item in model.KerukEquipments)
        {
            item.Id = 0;
            item.Entity = null;
            item.FkEntityId = 0;
        }

        // equipments (reklamasi)
        foreach (var item in model.ReklamasiEquipments)
        {
            item.Id = 0;
            item.Entity = null;
            item.FkEntityId = 0;
        }


        // locations
        foreach (var item in model.Locations)
        {
            item.Id = 0;
            item.Entity = null;
            item.FkEntityId = 0;

            foreach (var itemArea in item.Areas)
            {
                itemArea.Id = 0;
                itemArea.Entity = item;
                itemArea.FkEntityId = 0;

                foreach (var itemCoordinate in itemArea.Coordinates)
                {
                    itemCoordinate.Id = 0;
                    itemCoordinate.Entity = itemArea;
                    itemCoordinate.FkEntityId = 0;
                }
            }
        }

        // auditors
        foreach (var item in model.Auditors)
        {
            item.Id = 0;
            item.Entity = null;
            item.FkEntityId = 0;
            item.Auditor = null;
        }
    }


    protected override Task<IQueryable<KerjaKerukReklamasi>> ApplyQueryAsync(IQueryable<KerjaKerukReklamasi> query)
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
    [NonAction]
    [NotGenerated]
    public IQueryable<KerjaKerukReklamasi> ApplyCompleteQuery(IQueryable<KerjaKerukReklamasi> query)
    {
        query = query
            .Include(e => e.Auditors).ThenInclude(e => e.Auditor)
            .Include(e => e.Activities).ThenInclude(e => e.Specifications)
            .Include(e => e.KerukEquipments)
            .Include(e => e.ReklamasiEquipments)
            .Include(e => e.KerukRegions).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.ReklamasiRegions).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Locations).ThenInclude(e => e.Areas).ThenInclude(e => e.Coordinates)
            .Include(e => e.Owner)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<KerjaKerukReklamasi> ApplyViewQuery(IQueryable<KerjaKerukReklamasi> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<KerjaKerukReklamasi> ApplyEditQuery(IQueryable<KerjaKerukReklamasi> query)
    {
        query = query
            .Include(e => e.Documents)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<KerjaKerukReklamasi> ApplyListQuery(IQueryable<KerjaKerukReklamasi> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<KerjaKerukReklamasi> ApplyTaskListQuery(IQueryable<KerjaKerukReklamasi> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<KerjaKerukReklamasi> ApplyReportQuery(IQueryable<KerjaKerukReklamasi> query)
    {
        query = query
            .Include(e => e.Auditors).ThenInclude(e => e.Auditor)
            .Include(e => e.Company)
            .Include(e => e.Activities).ThenInclude(e => e.Specifications)
            .Include(e => e.Documents)
            .Include(e => e.Evaluators)
            .Include(e => e.KerukRegions).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.ReklamasiRegions).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Locations).ThenInclude(e => e.Areas).ThenInclude(e => e.Coordinates)
            .Include(e => e.KerukEquipments)
            .Include(e => e.ReklamasiEquipments);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<KerjaKerukReklamasi> ApplyRoleFilter(IQueryable<KerjaKerukReklamasi> query)
    {
        var nib = userResolverService.GetNib();
        var userId = userResolverService.GetNameIdentifier();
        var isAdmin = userResolverService.IsAdministrator();
        var isEvaluator = userResolverService.IsKerjaKerukReklamasiEvaluator();

        if (!string.IsNullOrWhiteSpace(nib))
            query = query.Where(e => e.FkOwnerId == nib);
        else if (!isAdmin)
            query = query.Where(e => e.LastStatus != null);

        if (isEvaluator)
            query = query.Where(e => e.Evaluators.Any(ev => ev.FkEvaluatorId == userId));

        return query;
    }

}

