using AutoMapper;
using LinqKit;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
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
using Model.Layanan.TERSUS.Base;
using Model.Layanan.TERSUS.Pembangunan;
using Model.Layanan.TERSUS.PerpanjanganPengembangan;
using Model.Layanan.TERSUS.PerpanjanganPengembangan.Dto;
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

namespace ServiceSehati.Controllers.Layanan;

[Produces("application/json")]
[Route("api/v1/tersus/perpanjangan/pengembangan/berita-acara")]
[Authorize(Policy = "Bearer")]
public class BeritaAcaraPerpanjanganPengembanganTersusController : CrudControllerAsync<BeritaAcaraPerpanjanganPengembanganTersus, long>
{
    private readonly ILogger<BeritaAcaraPerpanjanganPengembanganTersusController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly UserResolverService userResolverService;
    private readonly IDocumentService documentService;
    private readonly IMapper mapper;
    private readonly IMediator mediator;
    private readonly IStorageService storageService;

    private readonly TersusController tersusController;
    private readonly SehatiUploadController uploadController;
    private readonly string uploadPath = "Assets/Tersus/Public";
    private readonly LayananType layananType = LayananType.BaPerpanjanganPengembanganTersus;

    private readonly ILayananService<
        BeritaAcaraPerpanjanganPengembanganTersus,
        BeritaAcaraPerpanjanganPengembanganTersusStatus,
        BeritaAcaraPerpanjanganPengembanganTersusTransaction,
        BeritaAcaraPerpanjanganPengembanganTersusNote
        > layananService;

    private readonly ILayananChecklistService<
        BeritaAcaraPerpanjanganPengembanganTersus,
        BeritaAcaraPerpanjanganPengembanganTersusChecklist
        > layananChecklistService;

    public BeritaAcaraPerpanjanganPengembanganTersusController(
        SehatiDbContext dbContext,
        ILogger<BeritaAcaraPerpanjanganPengembanganTersusController> logger,
        IAuthorizationService authorizationService,
        UserResolverService userResolverService,
        IDocumentService documentService,
        IMapper mapper,
        IMediator mediator,
        IStorageService storageService,
        TersusController tersusController,
        SehatiUploadController uploadController,
        LayananServiceFactory layananServiceFactory,
        LayananChecklistServiceFactory layananChecklistServiceFactory
    ) : base(dbContext)
    {
        this.logger = logger;
        this.authorizationService = authorizationService;
        this.userResolverService = userResolverService;
        this.documentService = documentService;
        this.mapper = mapper;
        this.mediator = mediator;
        this.storageService = storageService;

        this.tersusController = tersusController;
        this.uploadController = uploadController;
        this.uploadController.uploadPath = uploadPath;

        layananService = layananServiceFactory.Create<
            BeritaAcaraPerpanjanganPengembanganTersus,
            BeritaAcaraPerpanjanganPengembanganTersusStatus,
            BeritaAcaraPerpanjanganPengembanganTersusTransaction,
            BeritaAcaraPerpanjanganPengembanganTersusNote
            >(layananType);

        layananChecklistService = layananChecklistServiceFactory.Create<
            BeritaAcaraPerpanjanganPengembanganTersus,
            BeritaAcaraPerpanjanganPengembanganTersusChecklist
            >(layananType);
    }

    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTersus)]
    public override Task<IList<BeritaAcaraPerpanjanganPengembanganTersus>> GetAllAsync()
    {
        return base.GetAllAsync();
    }

    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTersus)]
    public override async Task<BeritaAcaraPerpanjanganPengembanganTersus> GetAsync(long id)
    {
        var result = await base.GetAsync(id);
        return result;
    }

    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTersus)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    public override async Task<long> PostAsync([FromBody] BeritaAcaraPerpanjanganPengembanganTersus model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var sourceTersus = await dbContext.Set<Tersus>()
          .Where(e => e.Id == model.FkSourceTersusId)
          .Select(e => new Tersus { Id = e.Id, FkOwnerId = e.FkOwnerId })
          .AsNoTracking()
          .FirstAsync();

        var sourceTersusAuthorizationResult = await authorizationService.AuthorizeAsync(User, sourceTersus, new ManageModelHasCompanyRequirement());
        if (!sourceTersusAuthorizationResult.Succeeded)
            throw new ForbiddenException();

        var beritaAcaraId = await CreateAsync(model);
        return beritaAcaraId;
    }

    public override async Task<long> PutAsync([FromBody] BeritaAcaraPerpanjanganPengembanganTersus model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var sourceTersus = await dbContext.Set<Tersus>()
           .Where(e => e.Id == model.FkSourceTersusId)
           .Select(e => new Tersus { Id = e.Id, FkOwnerId = e.FkOwnerId })
           .AsNoTracking()
           .FirstAsync();

        var sourceTersusAuthorizationResult = await authorizationService.AuthorizeAsync(User, sourceTersus, new ManageModelHasCompanyRequirement());
        if (!sourceTersusAuthorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.FkTersusId != model.Tersus.Id)
            throw new ForbiddenException();

        var existingTersus = await dbContext.Set<Tersus>()
            .Where(e => e.Id == model.FkTersusId)
            .Select(e => new Tersus { Id = e.Id, FkOwnerId = e.FkOwnerId })
            .FirstAsync();

        var tersusAuthorizationResult = await authorizationService.AuthorizeAsync(User, existingTersus, new ManageModelHasCompanyRequirement());
        if (!tersusAuthorizationResult.Succeeded)
            throw new ForbiddenException();

        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersus>()
            .Include(e => e.Tersus)
            .Include(e => e.Documents)
            .Where(e => e.Id == model.Id)
            .FirstAsync();

        if (beritaAcara.LastStatus == BeritaAcaraPerpanjanganPengembanganTersusStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (beritaAcara.LastStatus == BeritaAcaraPerpanjanganPengembanganTersusStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        var beritaAcaraId = await UpdateAsync(beritaAcara, model);
        return beritaAcaraId;
    }

    public override async Task<long> DeleteAsync(long id)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersus>()
            .Include(e => e.Documents)
            .FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (beritaAcara.LastStatus != null)
            throw new BadRequestException("Hanya dapat menghapus berita acara yang berstatus draft.");

        using (var transaction = await dbContext.Database.BeginTransactionAsync())
        {
            try
            {
                await tersusController.RemoveAsync(beritaAcara.FkTersusId.Value);
                dbContext.RemoveRange(beritaAcara.Documents);
                dbContext.Remove(beritaAcara);
                await dbContext.SaveChangesAsync();
                await transaction.CommitAsync();
                return beritaAcara.Id;
            }
            catch (Exception)
            {
                await transaction.RollbackAsync();
                throw;
            }
        }
    }

    [HttpGet("feasible-for-permit")]
    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTersus)]
    public async Task<List<BeritaAcaraPerpanjanganPengembanganTersus>> GetAllFeasibleForPermitAsync()
    {
        var query = (IQueryable<BeritaAcaraPerpanjanganPengembanganTersus>)dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersus>();
        query = query.Include(e => e.PerpanjanganPengembanganTersuses);
        query = ApplyListQuery(query);
        query = query.Where(e => e.Tersus.InvalidatedDate == null && e.Tersus.Status == TersusStatus.Final);
        query = query.Where(e => e.PerpanjanganPengembanganTersuses.Count == 0 || e.PerpanjanganPengembanganTersuses.All(pt => pt.LastStatus == PerpanjanganPengembanganTersusStatus.Rejected));
        query = ApplyRoleFilter(query);
        return await query.ToListAsync();
    }

    [HttpGet("{id}/note")]
    public async Task<IList<BeritaAcaraPerpanjanganPengembanganTersusNote>> GetAllNotesAsync(long id)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengembanganTersusRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var nib = userResolverService.GetNib();
        return await layananService.GetAllNotesAsync(id, nib == null ? null : true);
    }

    [HttpPost("{id}/note")]
    public async Task<BeritaAcaraPerpanjanganPengembanganTersusNote> CreateNoteAsync(long id, [FromBody] BeritaAcaraPerpanjanganPengembanganTersusNote model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (string.IsNullOrWhiteSpace(model.Note))
            throw new BadRequestException("Note tidak ada.");

        var author = userResolverService.GetFullName();
        var note = layananService.GetNoteModel(beritaAcara, beritaAcara.LastStatus.Value, model.Note, author, false, false);
        dbContext.Add(note);
        await dbContext.SaveChangesAsync();
        return note;
    }

    [HttpGet("{id}/checklist")]
    public async Task<List<BeritaAcaraPerpanjanganPengembanganTersusChecklist>> GetAllChecklistsAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageBeritaAcaraPerpanjanganPengembanganTersusRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        return await layananChecklistService.GetAllChecklistsAsync(id);
    }

    [HttpPost("{id}/checklist")]
    public async Task<IActionResult> UpdateChecklistsAsync(long id, [FromBody] List<BeritaAcaraPerpanjanganPengembanganTersusChecklist> checklists)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await layananChecklistService.UpdateChecklistsAsync(id, checklists);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpGet("{id}/preview")]
    public async Task<FileStreamResult> PreviewAsync(long id)
    {
        var beritaAcaraQuery = (IQueryable<BeritaAcaraPerpanjanganPengembanganTersus>)dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersus>();
        beritaAcaraQuery = ApplyReportQuery(beritaAcaraQuery);
        beritaAcaraQuery = beritaAcaraQuery.AsNoTracking();
        var beritaAcara = await beritaAcaraQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var request = mapper.Map<PerpanjanganPengembanganTersusGenerateBeritaAcaraRequestDto>(beritaAcara);
        var documentStream = await documentService.GeneratePerpanjanganPengembanganTersusBeritaAcaraAsync(request, 11);
        return new FileStreamResult(documentStream, "application/pdf");
    }

    [HttpGet("{id}/transaction/last")]
    public async Task<BeritaAcaraPerpanjanganPengembanganTersusTransaction> GetLastTransactionAsync(long id)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengembanganTersusRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var statuses = GetQueryStrings<int>("st");
        var transaction = await dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersusTransaction>()
            .Where(e => e.FkEntityId == id && statuses.Contains((int)e.Status))
            .OrderByDescending(e => e.Id)
            .AsNoTracking()
            .FirstOrDefaultAsync();

        return transaction;
    }

    [HttpGet("task/port-authority/assign-audit-date")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<PaginatedResult<BeritaAcaraPerpanjanganPengembanganTersus>> GetAllAssignAuditDateTasksAsync()
    {
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdministrator = userResolverService.IsAdministrator();
        if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
            Queries["portAuthorityCode"] = satuanKerjaCode;

        Queries["taskDefinitionId"] = BeritaAcaraPerpanjanganPengembanganTersusTask.AssignAuditDate;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/port-authority/verification")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<PaginatedResult<BeritaAcaraPerpanjanganPengembanganTersus>> GetAllPortAuthorityVerificationTasksAsync()
    {
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdministrator = userResolverService.IsAdministrator();
        if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
            Queries["portAuthorityCode"] = satuanKerjaCode;

        Queries["taskDefinitionId"] = BeritaAcaraPerpanjanganPengembanganTersusTask.PortAuthorityVerification;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/navigation-district/verification")]
    [Authorize(Policy = SehatiRole.NavigationDistrictHead)]
    public async Task<PaginatedResult<BeritaAcaraPerpanjanganPengembanganTersus>> GetAllNavigationDistrictVerificationTasksAsync()
    {
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdministrator = userResolverService.IsAdministrator();
        if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
            Queries["navigationDistrictCode"] = satuanKerjaCode;
        Queries["taskDefinitionId"] = BeritaAcaraPerpanjanganPengembanganTersusTask.NavigationDistrictVerification;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/port-authority/approval")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<PaginatedResult<BeritaAcaraPerpanjanganPengembanganTersus>> GetAllPortAuthorityApprovalTasksAsync()
    {
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdministrator = userResolverService.IsAdministrator();
        if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
            Queries["portAuthorityCode"] = satuanKerjaCode;

        Queries["taskDefinitionId"] = BeritaAcaraPerpanjanganPengembanganTersusTask.PortAuthorityApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("{id}/submit")]
    public async Task<long> SubmitAsync(long id)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersus>()
            .Include(e => e.Owner)
            .Include(e => e.Tersus).ThenInclude(e => e.PortAuthority)
            .Include(e => e.Tersus).ThenInclude(e => e.NavigationDistrict)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (beritaAcara.ProcessInstanceKey != null)
            throw new BadRequestException("Permohonan ini sudah diajukan.");
        if (beritaAcara.LastStatus == BeritaAcaraPerpanjanganPengembanganTersusStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        IProcessInstanceResponse response = null;

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            beritaAcara.Number = string.IsNullOrWhiteSpace(beritaAcara.Number)
               ? await layananService.GetNumberAsync(LayananType.BaPerpanjanganPengembanganTersus, beritaAcara.Tersus.PortAuthority.Code, false)
               : beritaAcara.Number;

            var variables = new Dictionary<string, object>
            {
                { "id", id },
                { "type", LayananType.BaPerpanjanganPengembanganTersus },
                { "number", beritaAcara.Number },
                { "nib", beritaAcara.FkCompanyId },
                { "port_authority_code", beritaAcara.Tersus.PortAuthority.Code },
                { "navigation_district_code", beritaAcara.Tersus.NavigationDistrict.Code }
            };

            response = await layananService.StartWorkflowInstance(SehatiBpmn.BeritaAcaraPerpanjanganPengembanganTersus, JsonConvert.SerializeObject(variables));

            beritaAcara.PermitNumber = null;
            beritaAcara.SubmissionDate = DateTime.UtcNow;
            beritaAcara.ProcessInstanceKey = response.ProcessInstanceKey;
            beritaAcara.ProcessInstanceVersion = response.Version;
            beritaAcara.LastStatus = BeritaAcaraPerpanjanganPengembanganTersusStatus.Submitted;

            var trans = layananService.GetTransactionModel(beritaAcara, BeritaAcaraPerpanjanganPengembanganTersusStatus.Submitted);

            dbContext.Add(trans);
            dbContext.Update(beritaAcara);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            await mediator.Publish(new LayananSubmittedEvent { Number = beritaAcara.Number, LayananType = layananType, Company = beritaAcara.Owner });
            await mediator.Publish(new TersusTaskAssignedEvent { Number = beritaAcara.Number, LayananType = layananType, NextStatusNumber = (int)BeritaAcaraPerpanjanganPengembanganTersusStatus.AuditDateAssigned, SatuanKerjaCode = beritaAcara.Tersus.PortAuthority.Code });
            await mediator.Publish(new LayananTaskEvent { Number = beritaAcara.Number, ApplicantId = beritaAcara.FkOwnerId, LayananType = layananType, Status = ((int)BeritaAcaraPerpanjanganPengembanganTersusStatus.Submitted).ToString(), SatuanKerjaCodes = [beritaAcara.Tersus.PortAuthority.Code, beritaAcara.Tersus.NavigationDistrict.Code] });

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

    [HttpPost("{id}/assign-audit-date")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> AssignAuditDateAsync(long id, [FromBody] AssignAuditDateDto model)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersus>()
            .Include(e => e.Tersus).ThenInclude(e => e.PortAuthority)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (beritaAcara.LastStatus == BeritaAcaraPerpanjanganPengembanganTersusStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (beritaAcara.LastStatus == BeritaAcaraPerpanjanganPengembanganTersusStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        beritaAcara.AuditDate = DateHelper.GetUtcToday(model.Date);
        dbContext.Update(beritaAcara);
        await dbContext.SaveChangesAsync();
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/port-authority/approve-audit-date")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> ApproveAuditDateAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersus>()
            .Include(e => e.Tersus).ThenInclude(e => e.PortAuthority)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && beritaAcara.AuditDate == null)
            throw new BadRequestException("Harap isi tanggal audit.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = BeritaAcaraPerpanjanganPengembanganTersusStatus.AuditDateAssigned;
            await layananService.ApprovalSimpleAsync(beritaAcara, model, defaultStatus, null, ReviseAsync, RejectAsync);
            await transaction.CommitAsync();

            await mediator.Publish(new TersusTaskAssignedEvent { Number = beritaAcara.Number, LayananType = layananType, NextStatusNumber = (int)BeritaAcaraPerpanjanganPengembanganTersusStatus.VerifiedByPortAuthority, SatuanKerjaCode = beritaAcara.Tersus.PortAuthority.Code });
            await mediator.Publish(new LayananTaskEvent { Number = beritaAcara.Number, Status = ((int?)beritaAcara.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    [HttpPost("{id}/port-authority/auditor")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> UpdateAuditorPortAuthorityAsync(long id, [FromBody] UpdateAuditorDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await UpdateAuditorAsync(id, model, true);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/navigation-district/auditor")]
    [Authorize(Policy = SehatiRole.NavigationDistrictHead)]
    public async Task<IActionResult> UpdateAuditorNavigationDistrictAsync(long id, [FromBody] UpdateAuditorDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await UpdateAuditorAsync(id, model, false);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/port-authority/conclusion")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> UpdateConclusionPortAuthorityAsync(long id, [FromBody] BeritaAcaraPerpanjanganPengembanganTersusUpdateConclusionDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var allowedDocumentTypes = new List<BeritaAcaraPerpanjanganPengembanganTersusDocumentType> {
            BeritaAcaraPerpanjanganPengembanganTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan
        };

        if (!model.Documents.All(e => allowedDocumentTypes.Contains(e.Type)))
            throw new BadRequestException("Jenis dokumen tidak valid.");

        await UpdateConclusionAsync(id, model, true);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/navigation-district/conclusion")]
    [Authorize(Policy = SehatiRole.NavigationDistrictHead)]
    public async Task<IActionResult> UpdateConclusionNavigationDistrictAsync(long id, [FromBody] BeritaAcaraPerpanjanganPengembanganTersusUpdateConclusionDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var allowedDocumentTypes = new List<BeritaAcaraPerpanjanganPengembanganTersusDocumentType> {
            BeritaAcaraPerpanjanganPengembanganTersusDocumentType.DokumenLampiranDisnav
        };

        if (!model.Documents.All(e => allowedDocumentTypes.Contains(e.Type)))
            throw new BadRequestException("Jenis dokumen tidak valid.");

        await UpdateConclusionAsync(id, model, false);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/port-authority/tersus")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> UpdateTersusPortAuthorityAsync(long id, [FromBody] Tersus model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await UpdateTersusAsync(id, model, true);

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/navigation-district/tersus")]
    [Authorize(Policy = SehatiRole.NavigationDistrictHead)]
    public async Task<IActionResult> UpdateTersusNavigationDistrictAsync(long id, [FromBody] Tersus model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await UpdateTersusAsync(id, model, false);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/port-authority/approve-verification")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> ApproveVerificationPortAuthorityAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var status = await ApproveVerificationAsync(id, model, true);

        if (beritaAcara.LastStatus == BeritaAcaraPerpanjanganPengembanganTersusStatus.VerifiedByNavigationDistrict)
            await mediator.Publish(new TersusTaskAssignedEvent { Number = beritaAcara.Number, LayananType = layananType, NextStatusNumber = (int)BeritaAcaraPerpanjanganPengembanganTersusStatus.Finished, SatuanKerjaCode = beritaAcara.Tersus.PortAuthority.Code });
        await mediator.Publish(new LayananTaskEvent { Number = beritaAcara.Number, Status = ((int)status).ToString() });

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/navigation-district/approve-verification")]
    [Authorize(Policy = SehatiRole.NavigationDistrictHead)]
    public async Task<IActionResult> ApproveVerificationNavigationDistrictAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var status = await ApproveVerificationAsync(id, model, false);

        if (beritaAcara.LastStatus == BeritaAcaraPerpanjanganPengembanganTersusStatus.VerifiedByPortAuthority)
            await mediator.Publish(new TersusTaskAssignedEvent { Number = beritaAcara.Number, LayananType = layananType, NextStatusNumber = (int)BeritaAcaraPerpanjanganPengembanganTersusStatus.Finished, SatuanKerjaCode = beritaAcara.Tersus.PortAuthority.Code });
        await mediator.Publish(new LayananTaskEvent { Number = beritaAcara.Number, Status = ((int)status).ToString() });

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/approve")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> ApproveAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var nik = userResolverService.GetNik();
        if (string.IsNullOrWhiteSpace(nik))
            throw new BadRequestException("Pengguna harus memiliki nik untuk menandatangani dokumen.");

        var beritaAcaraQuery = (IQueryable<BeritaAcaraPerpanjanganPengembanganTersus>)dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersus>();
        beritaAcaraQuery = ApplyReportQuery(beritaAcaraQuery);
        var beritaAcara = await beritaAcaraQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var tersus = await dbContext.Set<Tersus>().FirstAsync(e => e.Id == beritaAcara.FkTersusId);

        var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var processInstanceKey = beritaAcara.ProcessInstanceKey.Value;
            var processInstanceVersion = beritaAcara.ProcessInstanceVersion.Value;
            var defaultStatus = BeritaAcaraPerpanjanganPengembanganTersusStatus.Finished;

            var status = await layananService.HandleApprovalAsync(beritaAcara, model.Status, defaultStatus, null, ReviseAsync, RejectAsync);
            beritaAcara.LastStatus = status;
            var trans = layananService.GetTransactionModel(beritaAcara.Id, processInstanceKey, processInstanceVersion, status);

            if (!string.IsNullOrWhiteSpace(model.Note))
            {
                var author = userResolverService.GetFullName();
                var isPublic = model.Status == ApprovalStatus.Reject || model.Status == ApprovalStatus.Revise;
                var note = layananService.GetNoteModel(beritaAcara, status, model.Note, author, isPublic, true);
                dbContext.Add(note);
            }

            if (model.Status == ApprovalStatus.Approve)
            {
                beritaAcara.PermitNumber = await layananService.GetNumberAsync(LayananType.BaPerpanjanganPengembanganTersus, beritaAcara.Tersus.PortAuthority.Code, true);
                beritaAcara.PermitDate = DateHelper.GetUtcToday(DateTime.Now);

                tersus.Number = beritaAcara.Number;
                tersus.PermitNumber = beritaAcara.PermitNumber;
                tersus.PermitDate = beritaAcara.PermitDate;
                tersus.Status = TersusStatus.Final;

                var signer = await dbContext.Set<Employee>().FirstAsync(e => e.Nik == userResolverService.GetNik());
                var (document, esignLog) = await GenerateDocumentAsync(beritaAcara, signer, model.Passphrase);

                dbContext.Add(document);
                dbContext.Add(esignLog);
                dbContext.Update(tersus);
            }

            dbContext.Add(trans);
            dbContext.Update(beritaAcara);
            await dbContext.SaveChangesAsync();

            if (model.Status == ApprovalStatus.Approve)
                await layananService.Complete(model.TaskId, new TaskCompleteRequestDto());
            else
                await layananService.CancelWorkflowInstance(processInstanceKey);

            await transaction.CommitAsync();
            transaction.Dispose();

            if (model.Status == ApprovalStatus.Approve)
                await mediator.Publish(new LayananApprovedEvent { Number = beritaAcara.Number, LayananType = layananType, Company = beritaAcara.Owner });
            await mediator.Publish(new LayananTaskEvent { Number = beritaAcara.Number, Status = ((int?)beritaAcara.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (EsignException<BeritaAcaraPerpanjanganPengembanganTersusEsignLog> ex)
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

    [HttpPost("upload/file")]
    [HttpPut("upload/file")]
    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTersus)]
    public async Task<Upload> UploadFileAsync([FromForm] UploadFileDto model)
    {
        var upload = await uploadController.UploadFileAsync(model, "application/pdf");
        return upload;
    }

    [HttpGet("download/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTersus)]
    public async Task<FileStreamResult> DownloadAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }

    private async Task<long> CreateAsync(BeritaAcaraPerpanjanganPengembanganTersus model, bool isRevision = false)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            // CLONE TERSUS FROM SOURCE
            var tersusQuery = (IQueryable<Tersus>)dbContext.Set<Tersus>();
            tersusQuery = tersusController.ApplyCompleteQuery(tersusQuery);
            var tersus = await tersusQuery.AsNoTracking().FirstAsync(e => e.Id == model.FkSourceTersusId);

            tersus.LayananType = LayananType.BaPerpanjanganPengembanganTersus;
            tersus.Status = TersusStatus.OnProgress;
            tersus.Documents = model.Tersus.Documents;

            var tersusId = await tersusController.CreateAsync(tersus, false, true, true);
            model.FkTersusId = tersusId;

            model.Id = 0;
            model.Key = isRevision ? model.Key : Guid.NewGuid().ToString();
            model.Revision = isRevision ? -1 : 0;
            model.Number = null;
            model.PermitNumber = null;
            model.PermitDate = null;

            model.SubmissionDate = null;
            model.AuditPlanDate = DateHelper.GetUtcToday(model.AuditPlanDate);
            model.AuditDate = null;

            model.ProcessInstanceKey = null;
            model.ProcessInstanceVersion = null;
            model.LastStatus = null;

            // REMOVE NAVIGATION PROPERTIES
            model.Company = null;
            model.Owner = null;
            model.Tersus = null;
            model.SourceTersus = null;

            foreach (var document in model.Documents)
            {
                document.Id = 0;
                document.Date = DateHelper.GetUtcToday(document.Date);
                document.ExpiredDate = DateHelper.GetUtcToday(document.ExpiredDate);
                document.Entity = null;
                document.FkEntityId = 0;
                document.Upload = null;
            }

            model.PortAuthorityConclusions = [];
            model.Transactions = [];
            model.Auditors = [];
            model.Notes = [];
            model.EsignLogs = [];
            model.PerpanjanganPengembanganTersuses = [];

            dbContext.Add(model);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            return model.Id;
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    private async Task<long> UpdateAsync(BeritaAcaraPerpanjanganPengembanganTersus beritaAcara, BeritaAcaraPerpanjanganPengembanganTersus model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            beritaAcara.AuditPlanDate = DateHelper.GetUtcToday(model.AuditPlanDate);
            beritaAcara.CompanyRepresentatives = model.CompanyRepresentatives;

            // CHECK APAKAH SOURCE TERSUS EXISTING SAMA GA DENGAN MODEL
            if (beritaAcara.FkSourceTersusId != model.FkSourceTersusId)
            {
                if (beritaAcara.FkTersusId.HasValue)
                    await tersusController.RemoveAsync(beritaAcara.FkTersusId.Value);

                // CLONE TERSUS FROM FEASIBLE TERSUS
                var tersusQuery = (IQueryable<Tersus>)dbContext.Set<Tersus>();
                tersusQuery = tersusController.ApplyCompleteQuery(tersusQuery);
                var tersus = await tersusQuery.AsNoTracking().FirstAsync(e => e.Id == model.FkSourceTersusId);

                tersus.LayananType = beritaAcara.Tersus.LayananType;
                tersus.Status = beritaAcara.Tersus.Status;
                tersus.Documents = model.Tersus.Documents;

                var tersusId = await tersusController.CreateAsync(tersus, false, true, true);
                beritaAcara.FkTersusId = tersusId;
                beritaAcara.FkSourceTersusId = model.FkSourceTersusId;
            }
            else // IF SAME JUST REPLACE TERSUS DOCUMENTS
            {
                var tersus = new Tersus { Id = beritaAcara.FkTersusId.Value, Documents = model.Tersus.Documents };
                await tersusController.UpdateDocumentsAsync(tersus);
            }

            // REMOVE DOCUMENTS AND ADD
            dbContext.RemoveRange(beritaAcara.Documents);

            foreach (var document in model.Documents)
            {
                document.Id = 0;
                document.Date = DateHelper.GetUtcToday(document.Date);
                document.ExpiredDate = DateHelper.GetUtcToday(document.ExpiredDate);
                document.Entity = null;
                document.FkEntityId = beritaAcara.Id;
                document.Upload = null;
            }

            beritaAcara.Documents.AddRange(model.Documents);

            dbContext.Update(beritaAcara);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            return beritaAcara.Id;
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    private async Task UpdateAuditorAsync(long id, UpdateAuditorDto model, bool isPortAuthority)
    {
        if (model.Document.FkUploadId == 0 || model.EmployeeIds.Count == 0)
            throw new BadRequestException("Harap lengkapi dokumen dan auditor.");

        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersus>()
            .Include(e => e.Auditors)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var documentType = isPortAuthority
            ? BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratTugasPenyelenggaraPelabuhan
            : BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratTugasDisnav;

        var document = beritaAcara.Documents.FirstOrDefault(e => e.Type == documentType);
        if (document == null)
        {
            document = new BeritaAcaraPerpanjanganPengembanganTersusDocument
            {
                Id = 0,
                Type = documentType,
                FkEntityId = beritaAcara.Id
            };

            beritaAcara.Documents.Add(document);
        }

        document.Number = model.Document.Number;
        document.Date = DateHelper.GetUtcToday(model.Document.Date);
        document.Issuer = model.Document.Issuer;
        document.Description = model.Document.Description;
        document.FkUploadId = model.Document.FkUploadId;

        // REMOVE ALL AUDITORS
        beritaAcara.Auditors = beritaAcara.Auditors.Where(e => e.IsPortAuthority == !isPortAuthority).ToList();
        var auditors = model.EmployeeIds.Select(employeeId =>
            new BeritaAcaraPerpanjanganPengembanganTersusAuditor
            {
                Id = 0,
                FkEmployeeId = employeeId,
                FkBeritaAcaraId = beritaAcara.Id,
                IsPortAuthority = isPortAuthority
            }
        );
        beritaAcara.Auditors.AddRange(auditors);

        dbContext.Update(beritaAcara);
        await dbContext.SaveChangesAsync();
    }

    private async Task UpdateConclusionAsync(long id, BeritaAcaraPerpanjanganPengembanganTersusUpdateConclusionDto model, bool isPortAuthority)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersus>()
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        // REMOVE DOCUMENTS AND ADD
        var newDocumentTypes = model.Documents.Select(e => e.Type).ToList();
        var oldDocuments = beritaAcara.Documents.Where(e => newDocumentTypes.Contains(e.Type)).ToList();
        if (oldDocuments.Count > 0)
            dbContext.RemoveRange(oldDocuments);

        foreach (var newDocument in model.Documents)
        {
            newDocument.Id = 0;
            newDocument.Date = DateHelper.GetUtcToday(newDocument.Date);
            newDocument.ExpiredDate = DateHelper.GetUtcToday(newDocument.ExpiredDate);
            newDocument.Entity = null;
            newDocument.FkEntityId = beritaAcara.Id;
            newDocument.Upload = null;

            beritaAcara.Documents.Add(newDocument);
        }

        if (isPortAuthority)
        {
            beritaAcara.PortAuthorityConclusions = model.Conclusions;
            beritaAcara.LateReason = model.LateReason;
        }
        else
            beritaAcara.NavigationDistrictConclusions = model.Conclusions;

        dbContext.Update(beritaAcara);
        await dbContext.SaveChangesAsync();
    }

    private async Task UpdateTersusAsync(long id, Tersus model, bool isPortAuthority)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersus>()
            .Include(e => e.Tersus)
            .Where(e => e.Id == id)
            .FirstAsync();

        Tersus toBeUpdatedTersus;

        if (isPortAuthority)
        {
            var tersus = beritaAcara.Tersus;
            toBeUpdatedTersus = model;
            toBeUpdatedTersus.Id = tersus.Id;

            // SET NOT UPDATED TERSUS PROPERTY
            toBeUpdatedTersus.DistanceFromProject = tersus.DistanceFromProject;
            toBeUpdatedTersus.PoolSize = tersus.PoolSize;
            toBeUpdatedTersus.PoolDepth = tersus.PoolDepth;
            toBeUpdatedTersus.ChannelLength = tersus.ChannelLength;
            toBeUpdatedTersus.ChannelWidth = tersus.ChannelWidth;
            toBeUpdatedTersus.ChannelDepth = tersus.ChannelDepth;
            toBeUpdatedTersus.OtherTechnicalData = tersus.OtherTechnicalData;
            toBeUpdatedTersus.SbnpFacilities = tersus.SbnpFacilities;

            await tersusController.UpdateAsync(toBeUpdatedTersus, true, true);
        }
        else
        {
            // SET UPDATED TERSUS PROPERTY BY NAVIGATION DISTRICT
            beritaAcara.Tersus.SbnpFacilities = model.SbnpFacilities;
            beritaAcara.Tersus.PoolSize = model.PoolSize;
            beritaAcara.Tersus.PoolDepth = model.PoolDepth;
            beritaAcara.Tersus.ChannelLength = model.ChannelLength;
            beritaAcara.Tersus.ChannelWidth = model.ChannelWidth;
            beritaAcara.Tersus.ChannelDepth = model.ChannelDepth;
            beritaAcara.Tersus.OtherTechnicalData = model.OtherTechnicalData;
            beritaAcara.Tersus.DistanceFromProject = model.DistanceFromProject;

            dbContext.Update(beritaAcara);
            await dbContext.SaveChangesAsync();
        }
    }

    private async Task<BeritaAcaraPerpanjanganPengembanganTersusStatus> ApproveVerificationAsync(long id, ApproveTaskDto model, bool isPortAuthority)
    {
        var hasSuratTugasPredicate = PredicateBuilder.New<BeritaAcaraPerpanjanganPengembanganTersusDocument>(false);
        var hasLampiranPredicate = PredicateBuilder.New<BeritaAcaraPerpanjanganPengembanganTersusDocument>(false);
        if (isPortAuthority)
        {
            hasSuratTugasPredicate = hasSuratTugasPredicate.Or(d => d.Type == BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratTugasPenyelenggaraPelabuhan);
            hasLampiranPredicate = hasLampiranPredicate.Or(d => d.Type == BeritaAcaraPerpanjanganPengembanganTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan);
        }
        else
        {
            hasSuratTugasPredicate = hasSuratTugasPredicate.Or(d => d.Type == BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratTugasDisnav);
            hasLampiranPredicate = hasLampiranPredicate.Or(d => d.Type == BeritaAcaraPerpanjanganPengembanganTersusDocumentType.DokumenLampiranDisnav);
        }

        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersus>()
            .Include(e => e.Tersus)
            .Include(e => e.Auditors)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var hasSuratTugas = beritaAcara.Documents.Where(hasSuratTugasPredicate).Any();
        var hasLampiran = beritaAcara.Documents.Where(hasLampiranPredicate).Any();

        if (model.Status != ApprovalStatus.Approve && !isPortAuthority)
            throw new BadRequestException("Hanya penyelenggara pelabuhan yang bisa menolak atau mengembalikan permohonan.");

        // CHECK AUDITOR, SURAT TUGAS, DAN APPROVAL STATUS
        if (model.Status == ApprovalStatus.Approve)
        {
            if (beritaAcara.Auditors.Count == 0)
                throw new BadRequestException("Harap lengkapi auditor.");
            if (!hasSuratTugas)
                throw new BadRequestException("Harap lengkapi dokumen surat tugas.");
            if (!hasLampiran)
                throw new BadRequestException("Harap lengkapi dokumen lampiran.");
            if (beritaAcara.Tersus.SbnpFacilities.Count < 1 && !isPortAuthority)
                throw new BadRequestException("Harap lengkapi fasilitas SBNP.");
            if (string.IsNullOrEmpty(beritaAcara.LateReason) && isPortAuthority)
                throw new BadRequestException("Harap isi justifikasi keterlambatan pengembangan.");
        }

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = isPortAuthority
               ? BeritaAcaraPerpanjanganPengembanganTersusStatus.VerifiedByPortAuthority
               : BeritaAcaraPerpanjanganPengembanganTersusStatus.VerifiedByNavigationDistrict;
            await layananService.ApprovalSimpleAsync(beritaAcara, model, defaultStatus, null, ReviseAsync, RejectAsync);
            await transaction.CommitAsync();
            return beritaAcara.LastStatus.Value;
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    private async Task<(BeritaAcaraPerpanjanganPengembanganTersusDocument, BeritaAcaraPerpanjanganPengembanganTersusEsignLog)> GenerateDocumentAsync(BeritaAcaraPerpanjanganPengembanganTersus beritaAcara, Employee signer, string passphrase)
    {
        var request = mapper.Map<PerpanjanganPengembanganTersusGenerateBeritaAcaraRequestDto>(beritaAcara);
        request.Signer = mapper.Map<ReportEmployeeDto>(signer);

        var overrideSigners = await dbContext.Set<Signer>()
            .Where(e => e.Nik == signer.Nik)
            .AsNoTracking()
            .ToListAsync();

        if (overrideSigners.Any())
        {
            var signerRole = SehatiRole.PortAuthorityHead;
            request.Signer.Name = overrideSigners.First().Name;
            request.Signer.IsPlt = overrideSigners.Any(e => e.IsPlt && e.Role == signerRole);
            request.Signer.IsPlh = overrideSigners.Any(e => e.IsPlh && e.Role == signerRole);
        }

        var documentStream = await documentService.GeneratePerpanjanganPengembanganTersusBeritaAcaraAsync(request, 11);
        var fileName = "berita-acara-perpanjangan-pengembangan-tersus-" + beritaAcara.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";

        List<Stream> toBeMergedDocumentStreams = [documentStream];

        var portAuthorityAttachment = await dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersusDocument>()
            .Include(e => e.Upload)
            .Where(e => e.FkEntityId == beritaAcara.Id)
            .Where(e => e.Type == BeritaAcaraPerpanjanganPengembanganTersusDocumentType.DokumenLampiranPenyelenggaraPelabuhan)
            .FirstOrDefaultAsync();

        if (portAuthorityAttachment != null)
        {
            var portAuthorityAttachmentFilePath = Path.Combine(uploadPath, portAuthorityAttachment.Upload.Url);
            var portAuthorityAttachmentStream = await storageService.ReadAsync(portAuthorityAttachmentFilePath);
            toBeMergedDocumentStreams.Add(portAuthorityAttachmentStream);
        }

        var navigationDistrictAttachment = await dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersusDocument>()
           .Include(e => e.Upload)
           .Where(e => e.FkEntityId == beritaAcara.Id)
           .Where(e => e.Type == BeritaAcaraPerpanjanganPengembanganTersusDocumentType.DokumenLampiranDisnav)
           .FirstOrDefaultAsync();

        if (navigationDistrictAttachment != null)
        {
            var navigationDistrictAttachmentFilePath = Path.Combine(uploadPath, navigationDistrictAttachment.Upload.Url);
            var navigationDistrictAttachmentStream = await storageService.ReadAsync(navigationDistrictAttachmentFilePath);
            toBeMergedDocumentStreams.Add(navigationDistrictAttachmentStream);
        }

        var mergedDocumentStream = PdfHelper.MergePdf(toBeMergedDocumentStreams);
        mergedDocumentStream.Seek(0, SeekOrigin.Begin);

        var signResponse = await documentService.SignAsync(mergedDocumentStream, new SignDocumentRequestDto
        {
            Path = fileName,
            Nik = signer.Nik,
            Passphrase = passphrase
        });

        // ADD ESIGN LOG
        var esignLog = new BeritaAcaraPerpanjanganPengembanganTersusEsignLog
        {
            LogDate = DateTime.UtcNow,
            Signer = signer.Nik,
            Succeed = string.IsNullOrEmpty(signResponse.Error),
            Message = string.IsNullOrEmpty(signResponse.Error) ? signResponse.Message : signResponse.Error,
            FkEntityId = beritaAcara.Id
        };

        // DISPOSE
        toBeMergedDocumentStreams.ForEach(stream => { stream.Dispose(); });
        mergedDocumentStream.Dispose();

        if (!string.IsNullOrWhiteSpace(signResponse.Error))
            throw new EsignException<BeritaAcaraPerpanjanganPengembanganTersusEsignLog>(esignLog);

        // SAVE BASE64 FILE
        var content = Convert.FromBase64String(signResponse.Base64File);
        using (var ms = new MemoryStream(content))
        {
            var upload = await uploadController.UploadFileAsync(ms, fileName, ms.Length, UploadType.Document);
            var document = new BeritaAcaraPerpanjanganPengembanganTersusDocument
            {
                Type = BeritaAcaraPerpanjanganPengembanganTersusDocumentType.SuratIjin,
                FkEntityId = beritaAcara.Id,
                FkUploadId = upload.Id,
            };

            return (document, esignLog);
        }
    }

    private async Task RejectAsync(BeritaAcaraPerpanjanganPengembanganTersus model)
    {
        await tersusController.RejectAsync(model.FkTersusId.Value);

        var company = await dbContext.Set<Company>()
            .Where(e => e.Id == model.FkOwnerId)
            .Select(e => new Company { Email = e.Email, PhoneNumber = e.PhoneNumber })
            .AsNoTracking()
            .FirstAsync();

        await mediator.Publish(new LayananRejectedEvent { Number = model.Number, LayananType = layananType, Company = company });
    }

    private async Task ReviseAsync(BeritaAcaraPerpanjanganPengembanganTersus model)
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

    private async Task<PaginatedResult<BeritaAcaraPerpanjanganPengembanganTersus>> GetAllByTaskAsync()
    {
        Queries["state"] = TaskState.Created;
        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        var processInstanceKeys = tasks.Select(e => long.Parse(e.ProcessInstanceKey)).ToList();

        var query = (IQueryable<BeritaAcaraPerpanjanganPengembanganTersus>)dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersus>();
        query = await ApplyQueryAsync(query);
        query = query.Where(e => e.ProcessInstanceKey.HasValue && processInstanceKeys.Contains(e.ProcessInstanceKey.Value));
        query = ApplyPageAndSort(query);

        var entities = await query.ToListAsync();
        var taskIdDict = tasks.ToDictionary(e => long.Parse(e.ProcessInstanceKey), e => e.Id);
        foreach (var entity in entities)
        {
            taskIdDict.TryGetValue(entity.ProcessInstanceKey.Value, out var taskId);
            entity.TaskId = taskId;
        }

        return new PaginatedResult<BeritaAcaraPerpanjanganPengembanganTersus> { Entities = entities, Count = tasks.Count };
    }

    private async Task<BeritaAcaraPerpanjanganPengembanganTersus> GetForValidationByIdAsync(long id)
    {
        return await dbContext.Set<BeritaAcaraPerpanjanganPengembanganTersus>()
            .Include(e => e.Tersus).ThenInclude(e => e.PortAuthority)
            .Include(e => e.Tersus).ThenInclude(e => e.NavigationDistrict)
            .Where(e => e.Id == id)
            .Select(e => new BeritaAcaraPerpanjanganPengembanganTersus
            {
                Id = e.Id,
                Number = e.Number,
                LastStatus = e.LastStatus,
                FkOwnerId = e.FkOwnerId,
                Tersus = new Tersus
                {
                    PortAuthority = new SatuanKerja
                    {
                        Id = e.Tersus.PortAuthority.Id,
                        Code = e.Tersus.PortAuthority.Code,
                    },
                    NavigationDistrict = new SatuanKerja
                    {
                        Id = e.Tersus.NavigationDistrict.Id,
                        Code = e.Tersus.NavigationDistrict.Code,
                    },
                    FkPortAuthorityId = e.Tersus.FkPortAuthorityId,
                    FkNavigationDistrictId = e.Tersus.FkNavigationDistrictId
                }
            })
            .AsNoTracking()
            .FirstAsync();
    }

    protected override Task<IQueryable<BeritaAcaraPerpanjanganPengembanganTersus>> ApplyQueryAsync(IQueryable<BeritaAcaraPerpanjanganPengembanganTersus> query)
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

        var lastStatus = GetQueryString<string>("lastStatus");
        if (!string.IsNullOrWhiteSpace(lastStatus))
            query = query.Where(e => e.LastStatus == (BeritaAcaraPerpanjanganPengembanganTersusStatus)Enum.Parse(typeof(BeritaAcaraPerpanjanganPengembanganTersusStatus), lastStatus));

        var key = GetQueryString<string>("key");
        if (!string.IsNullOrWhiteSpace(key))
            query = query.Where(e => e.Key == key);

        var keywords = GetQueryString<string>("keywords");
        if (!string.IsNullOrWhiteSpace(keywords))
            query = query.Where(e => EF.Functions.ILike(e.Number, "%" + keywords + "%")
                || EF.Functions.ILike(e.Tersus.Region.Name, "%" + keywords + "%"));

        query = ApplyRoleFilter(query);

        query = query.AsNoTracking();

        return base.ApplyQueryAsync(query);
    }

    protected IQueryable<BeritaAcaraPerpanjanganPengembanganTersus> ApplyRoleFilter(IQueryable<BeritaAcaraPerpanjanganPengembanganTersus> query)
    {
        var nib = userResolverService.GetNib();
        var isAdmin = userResolverService.IsAdministrator();

        if (!string.IsNullOrWhiteSpace(nib))
            query = query.Where(e => e.FkOwnerId == nib);
        else if (!isAdmin)
            query = query.Where(e => e.LastStatus != null); // FOR OTHER ROLE, FILTER IF HAVE STATUS

        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isPortAuthorityHead = userResolverService.IsPortAuthorityHead();
        var isNavigationDistrictHead = userResolverService.IsNavigationDistrictHead();

        if (isPortAuthorityHead)
            query = query.Where(e => e.Tersus.PortAuthority.Code == satuanKerjaCode);
        else if (isNavigationDistrictHead)
            query = query.Where(e => e.Tersus.NavigationDistrict.Code == satuanKerjaCode);

        return query;
    }

    protected IQueryable<BeritaAcaraPerpanjanganPengembanganTersus> ApplyCompleteQuery(IQueryable<BeritaAcaraPerpanjanganPengembanganTersus> query)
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

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Auditors).ThenInclude(e => e.Employee);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<BeritaAcaraPerpanjanganPengembanganTersus> ApplyViewQuery(IQueryable<BeritaAcaraPerpanjanganPengembanganTersus> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Auditors).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<BeritaAcaraPerpanjanganPengembanganTersus> ApplyEditQuery(IQueryable<BeritaAcaraPerpanjanganPengembanganTersus> query)
    {
        query = query
            .Include(e => e.Documents)
            .Include(e => e.Tersus).ThenInclude(e => e.Documents)
            .Include(e => e.Tersus).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<BeritaAcaraPerpanjanganPengembanganTersus> ApplyListQuery(IQueryable<BeritaAcaraPerpanjanganPengembanganTersus> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Tersus).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<BeritaAcaraPerpanjanganPengembanganTersus> ApplyTaskListQuery(IQueryable<BeritaAcaraPerpanjanganPengembanganTersus> query)
    {
        query = query
            .Include(e => e.Tersus)
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Auditors.OrderByDescending(a => a.IsPortAuthority)).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<BeritaAcaraPerpanjanganPengembanganTersus> ApplyReportQuery(IQueryable<BeritaAcaraPerpanjanganPengembanganTersus> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Checklists)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.SourceTersus).ThenInclude(e => e.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
            .Include(e => e.SourceTersus).ThenInclude(e => e.Terminal)
            .Include(e => e.SourceTersus).ThenInclude(e => e.PortAuthority)
            .Include(e => e.SourceTersus).ThenInclude(e => e.NavigationDistrict)
            .Include(e => e.SourceTersus).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.SourceTersus).ThenInclude(e => e.ProjectRegion).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.SourceTersus).ThenInclude(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
            .Include(e => e.SourceTersus).ThenInclude(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
            .Include(e => e.SourceTersus).ThenInclude(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Type)
            .Include(e => e.SourceTersus).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.SourceTersus).ThenInclude(e => e.TersusKblis).ThenInclude(e => e.Kbli)
            .Include(e => e.SourceTersus).ThenInclude(e => e.LandWorkAreas)
            .Include(e => e.SourceTersus).ThenInclude(e => e.WaterWorkAreas)
            .Include(e => e.SourceTersus).ThenInclude(e => e.PortInterestAreas)
            .Include(e => e.SourceTersus).ThenInclude(e => e.BreakWaterCoordinates)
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
            .Include(e => e.Auditors).ThenInclude(e => e.Employee);

        query = query.AsSplitQuery();

        return query;
    }
}
