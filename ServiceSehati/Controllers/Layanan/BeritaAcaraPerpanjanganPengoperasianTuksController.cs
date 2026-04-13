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
using Model.Layanan.TERSUS.Pembangunan;
using Model.Layanan.TUKS.Base;
using Model.Layanan.TUKS.PerpanjanganPengoperasian;
using Model.Layanan.TUKS.PerpanjanganPengoperasian.Dto;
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
[Route("api/v1/tuks/perpanjangan/pengoperasian/berita-acara")]
[Authorize(Policy = "Bearer")]
public class BeritaAcaraPerpanjanganPengoperasianTuksController : CrudControllerAsync<BeritaAcaraPerpanjanganPengoperasianTuks, long>
{
    private readonly ILogger<BeritaAcaraPerpanjanganPengoperasianTuksController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly UserResolverService userResolverService;
    private readonly IDocumentService documentService;
    private readonly IMapper mapper;
    private readonly IMediator mediator;
    private readonly IStorageService storageService;

    private readonly TuksController tuksController;
    private readonly SehatiUploadController uploadController;
    private readonly string uploadPath = "Assets/Tuks/Public";
    private readonly LayananType layananType = LayananType.BaPerpanjanganPengoperasianTuks;

    private readonly ILayananService<
        BeritaAcaraPerpanjanganPengoperasianTuks,
        BeritaAcaraPerpanjanganPengoperasianTuksStatus,
        BeritaAcaraPerpanjanganPengoperasianTuksTransaction,
        BeritaAcaraPerpanjanganPengoperasianTuksNote
        > layananService;

    private readonly ILayananChecklistService<
      BeritaAcaraPerpanjanganPengoperasianTuks,
      BeritaAcaraPerpanjanganPengoperasianTuksChecklist
      > layananChecklistService;

    public BeritaAcaraPerpanjanganPengoperasianTuksController(
        SehatiDbContext dbContext,
        ILogger<BeritaAcaraPerpanjanganPengoperasianTuksController> logger,
        IAuthorizationService authorizationService,
        UserResolverService userResolverService,
        IDocumentService documentService,
        IMapper mapper,
        IMediator mediator,
        IStorageService storageService,
        TuksController tuksController,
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

        this.tuksController = tuksController;
        this.uploadController = uploadController;
        this.uploadController.uploadPath = uploadPath;

        layananService = layananServiceFactory.Create<
            BeritaAcaraPerpanjanganPengoperasianTuks,
            BeritaAcaraPerpanjanganPengoperasianTuksStatus,
            BeritaAcaraPerpanjanganPengoperasianTuksTransaction,
            BeritaAcaraPerpanjanganPengoperasianTuksNote
            >(layananType);

        layananChecklistService = layananChecklistServiceFactory.Create<
         BeritaAcaraPerpanjanganPengoperasianTuks,
         BeritaAcaraPerpanjanganPengoperasianTuksChecklist
         >(layananType);
    }

    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTuks)]
    public override Task<IList<BeritaAcaraPerpanjanganPengoperasianTuks>> GetAllAsync()
    {
        return base.GetAllAsync();
    }

    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTuks)]
    public override async Task<BeritaAcaraPerpanjanganPengoperasianTuks> GetAsync(long id)
    {
        var result = await base.GetAsync(id);
        return result;
    }

    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTuks)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    public override async Task<long> PostAsync([FromBody] BeritaAcaraPerpanjanganPengoperasianTuks model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var sourceTuks = await dbContext.Set<Tuks>()
          .Where(e => e.Id == model.FkSourceTuksId)
          .Select(e => new Tuks { Id = e.Id, FkOwnerId = e.FkOwnerId })
          .AsNoTracking()
          .FirstAsync();

        var sourceTuksAuthorizationResult = await authorizationService.AuthorizeAsync(User, sourceTuks, new ManageModelHasCompanyRequirement());
        if (!sourceTuksAuthorizationResult.Succeeded)
            throw new ForbiddenException();

        var beritaAcaraId = await CreateAsync(model);
        return beritaAcaraId;
    }

    public override async Task<long> PutAsync([FromBody] BeritaAcaraPerpanjanganPengoperasianTuks model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var sourceTuks = await dbContext.Set<Tuks>()
           .Where(e => e.Id == model.FkSourceTuksId)
           .Select(e => new Tuks { Id = e.Id, FkOwnerId = e.FkOwnerId })
           .AsNoTracking()
           .FirstAsync();

        var sourceTuksAuthorizationResult = await authorizationService.AuthorizeAsync(User, sourceTuks, new ManageModelHasCompanyRequirement());
        if (!sourceTuksAuthorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.FkTuksId != model.Tuks.Id)
            throw new ForbiddenException();

        var existingTuks = await dbContext.Set<Tuks>()
            .Where(e => e.Id == model.FkTuksId)
            .Select(e => new Tuks { Id = e.Id, FkOwnerId = e.FkOwnerId })
            .FirstAsync();

        var tuksAuthorizationResult = await authorizationService.AuthorizeAsync(User, existingTuks, new ManageModelHasCompanyRequirement());
        if (!tuksAuthorizationResult.Succeeded)
            throw new ForbiddenException();

        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuks>()
            .Include(e => e.Tuks)
            .Include(e => e.Documents)
            .Where(e => e.Id == model.Id)
            .FirstAsync();

        if (beritaAcara.LastStatus == BeritaAcaraPerpanjanganPengoperasianTuksStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (beritaAcara.LastStatus == BeritaAcaraPerpanjanganPengoperasianTuksStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        var beritaAcaraId = await UpdateAsync(beritaAcara, model);
        return beritaAcaraId;
    }

    public override async Task<long> DeleteAsync(long id)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuks>()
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
                await tuksController.RemoveAsync(beritaAcara.FkTuksId.Value);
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
    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTuks)]
    public async Task<List<BeritaAcaraPerpanjanganPengoperasianTuks>> GetAllFeasibleForPermitAsync()
    {
        var query = (IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks>)dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuks>();
        query = query.Include(e => e.PerpanjanganPengoperasianTukses);
        query = ApplyListQuery(query);
        query = query.Where(e => e.Tuks.InvalidatedDate == null && e.Tuks.Status == TuksStatus.Final);
        query = query.Where(e => e.PerpanjanganPengoperasianTukses.Count == 0 || e.PerpanjanganPengoperasianTukses.All(pt => pt.LastStatus == PerpanjanganPengoperasianTuksStatus.Rejected));
        query = ApplyRoleFilter(query);
        return await query.ToListAsync();
    }

    [HttpGet("{id}/note")]
    public async Task<IList<BeritaAcaraPerpanjanganPengoperasianTuksNote>> GetAllNotesAsync(long id)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengoperasianTuksRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var nib = userResolverService.GetNib();
        return await layananService.GetAllNotesAsync(id, nib == null ? null : true);
    }

    [HttpPost("{id}/note")]
    public async Task<BeritaAcaraPerpanjanganPengoperasianTuksNote> CreateNoteAsync(long id, [FromBody] BeritaAcaraPerpanjanganPengoperasianTuksNote model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengoperasianTuksInternalRequirement());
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
    public async Task<List<BeritaAcaraPerpanjanganPengoperasianTuksChecklist>> GetAllChecklistsAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageBeritaAcaraPerpanjanganPengoperasianTuksRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        return await layananChecklistService.GetAllChecklistsAsync(id);
    }

    [HttpPost("{id}/checklist")]
    public async Task<IActionResult> UpdateChecklistsAsync(long id, [FromBody] List<BeritaAcaraPerpanjanganPengoperasianTuksChecklist> checklists)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageBeritaAcaraPerpanjanganPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await layananChecklistService.UpdateChecklistsAsync(id, checklists);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpGet("{id}/preview")]
    public async Task<FileStreamResult> PreviewAsync(long id)
    {
        var beritaAcaraQuery = (IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks>)dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuks>();
        beritaAcaraQuery = ApplyReportQuery(beritaAcaraQuery);
        beritaAcaraQuery = beritaAcaraQuery.AsNoTracking();
        var beritaAcara = await beritaAcaraQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var request = mapper.Map<PerpanjanganPengoperasianTuksGenerateBeritaAcaraRequestDto>(beritaAcara);
        var documentStream = await documentService.GeneratePerpanjanganPengoperasianTuksBeritaAcaraAsync(request, 11);
        return new FileStreamResult(documentStream, "application/pdf");
    }

    [HttpGet("{id}/transaction/last")]
    public async Task<BeritaAcaraPerpanjanganPengoperasianTuksTransaction> GetLastTransactionAsync(long id)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengoperasianTuksRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var statuses = GetQueryStrings<int>("st");
        var transaction = await dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuksTransaction>()
            .Where(e => e.FkEntityId == id && statuses.Contains((int)e.Status))
            .OrderByDescending(e => e.Id)
            .AsNoTracking()
            .FirstOrDefaultAsync();

        return transaction;
    }

    [HttpGet("task/port-authority/assign-audit-date")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<PaginatedResult<BeritaAcaraPerpanjanganPengoperasianTuks>> GetAllAssignAuditDateTasksAsync()
    {
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdministrator = userResolverService.IsAdministrator();
        if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
            Queries["portAuthorityCode"] = satuanKerjaCode;

        Queries["taskDefinitionId"] = BeritaAcaraPerpanjanganPengoperasianTuksTask.AssignAuditDate;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/port-authority/verification")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<PaginatedResult<BeritaAcaraPerpanjanganPengoperasianTuks>> GetAllPortAuthorityVerificationTasksAsync()
    {
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdministrator = userResolverService.IsAdministrator();
        if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
            Queries["portAuthorityCode"] = satuanKerjaCode;

        Queries["taskDefinitionId"] = BeritaAcaraPerpanjanganPengoperasianTuksTask.PortAuthorityVerification;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/port-authority/approval")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<PaginatedResult<BeritaAcaraPerpanjanganPengoperasianTuks>> GetAllPortAuthorityApprovalTasksAsync()
    {
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdministrator = userResolverService.IsAdministrator();
        if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
            Queries["portAuthorityCode"] = satuanKerjaCode;

        Queries["taskDefinitionId"] = BeritaAcaraPerpanjanganPengoperasianTuksTask.PortAuthorityApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("{id}/submit")]
    public async Task<long> SubmitAsync(long id)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuks>()
            .Include(e => e.Owner)
            .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (beritaAcara.ProcessInstanceKey != null)
            throw new BadRequestException("Permohonan ini sudah diajukan.");
        if (beritaAcara.LastStatus == BeritaAcaraPerpanjanganPengoperasianTuksStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        IProcessInstanceResponse response = null;

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            beritaAcara.Number = string.IsNullOrWhiteSpace(beritaAcara.Number)
                ? await layananService.GetNumberAsync(LayananType.BaPerpanjanganPengoperasianTuks, beritaAcara.Tuks.PortAuthority.Code, false)
                : beritaAcara.Number;

            var variables = new Dictionary<string, object>
            {
                { "id", id },
                { "type", LayananType.BaPerpanjanganPengoperasianTuks },
                { "number", beritaAcara.Number },
                { "nib", beritaAcara.FkCompanyId },
                { "port_authority_code", beritaAcara.Tuks.PortAuthority.Code }
            };

            response = await layananService.StartWorkflowInstance(SehatiBpmn.BeritaAcaraPerpanjanganPengoperasianTuks, JsonConvert.SerializeObject(variables));

            beritaAcara.PermitNumber = null;
            beritaAcara.SubmissionDate = DateTime.UtcNow;
            beritaAcara.ProcessInstanceKey = response.ProcessInstanceKey;
            beritaAcara.ProcessInstanceVersion = response.Version;
            beritaAcara.LastStatus = BeritaAcaraPerpanjanganPengoperasianTuksStatus.Submitted;

            var trans = layananService.GetTransactionModel(beritaAcara, BeritaAcaraPerpanjanganPengoperasianTuksStatus.Submitted);

            dbContext.Add(trans);
            dbContext.Update(beritaAcara);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            await mediator.Publish(new LayananSubmittedEvent { Number = beritaAcara.Number, LayananType = layananType, Company = beritaAcara.Owner });
            await mediator.Publish(new TuksTaskAssignedEvent { Number = beritaAcara.Number, LayananType = layananType, NextStatusNumber = (int)BeritaAcaraPerpanjanganPengoperasianTuksStatus.AuditDateAssigned, SatuanKerjaCode = beritaAcara.Tuks.PortAuthority.Code });
            await mediator.Publish(new LayananTaskEvent { Number = beritaAcara.Number, ApplicantId = beritaAcara.FkOwnerId, LayananType = layananType, Status = ((int)BeritaAcaraPerpanjanganPengoperasianTuksStatus.Submitted).ToString(), SatuanKerjaCodes = [beritaAcara.Tuks.PortAuthority.Code] });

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
        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuks>()
            .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (beritaAcara.LastStatus == BeritaAcaraPerpanjanganPengoperasianTuksStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (beritaAcara.LastStatus == BeritaAcaraPerpanjanganPengoperasianTuksStatus.Rejected)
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
        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuks>()
            .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && beritaAcara.AuditDate == null)
            throw new BadRequestException("Harap isi tanggal audit.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = BeritaAcaraPerpanjanganPengoperasianTuksStatus.AuditDateAssigned;
            await layananService.ApprovalSimpleAsync(beritaAcara, model, defaultStatus, null, ReviseAsync, RejectAsync);
            await transaction.CommitAsync();

            await mediator.Publish(new TuksTaskAssignedEvent { Number = beritaAcara.Number, LayananType = layananType, NextStatusNumber = (int)BeritaAcaraPerpanjanganPengoperasianTuksStatus.VerifiedByPortAuthority, SatuanKerjaCode = beritaAcara.Tuks.PortAuthority.Code });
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
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await UpdateAuditorAsync(id, model);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/port-authority/conclusion")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> UpdateConclusionPortAuthorityAsync(long id, [FromBody] BeritaAcaraPerpanjanganPengoperasianTuksUpdateConclusionDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var allowedDocumentTypes = new List<BeritaAcaraPerpanjanganPengoperasianTuksDocumentType> {
            BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan
        };

        if (!model.Documents.All(e => allowedDocumentTypes.Contains(e.Type)))
            throw new BadRequestException("Jenis dokumen tidak valid.");

        await UpdateConclusionAsync(id, model);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/port-authority/tuks")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> UpdateTuksPortAuthorityAsync(long id, [FromBody] Tuks model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await UpdateTuksAsync(id, model, true);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/port-authority/approve-verification")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> ApproveVerificationPortAuthorityAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var status = await ApproveVerificationAsync(id, model);

        await mediator.Publish(new TuksTaskAssignedEvent { Number = beritaAcara.Number, LayananType = layananType, NextStatusNumber = (int)BeritaAcaraPerpanjanganPengoperasianTuksStatus.Finished, SatuanKerjaCode = beritaAcara.Tuks.PortAuthority.Code });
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

        var beritaAcaraQuery = (IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks>)dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuks>();
        beritaAcaraQuery = ApplyReportQuery(beritaAcaraQuery);
        var beritaAcara = await beritaAcaraQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPerpanjanganPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (beritaAcara.Checklists.Count == 0 || !beritaAcara.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        var tuks = await dbContext.Set<Tuks>().FirstAsync(e => e.Id == beritaAcara.FkTuksId);

        var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var processInstanceKey = beritaAcara.ProcessInstanceKey.Value;
            var processInstanceVersion = beritaAcara.ProcessInstanceVersion.Value;
            var defaultStatus = BeritaAcaraPerpanjanganPengoperasianTuksStatus.Finished;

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
                beritaAcara.PermitNumber = await layananService.GetNumberAsync(LayananType.BaPerpanjanganPengoperasianTuks, beritaAcara.Tuks.PortAuthority.Code, true);
                beritaAcara.PermitDate = DateHelper.GetUtcToday(DateTime.Now);

                tuks.Number = beritaAcara.Number;
                tuks.PermitNumber = beritaAcara.PermitNumber;
                tuks.PermitDate = beritaAcara.PermitDate;
                tuks.Status = TuksStatus.Final;

                var signer = await dbContext.Set<Employee>().FirstAsync(e => e.Nik == userResolverService.GetNik());
                var (document, esignLog) = await GenerateDocumentAsync(beritaAcara, signer, model.Passphrase);

                dbContext.Add(document);
                dbContext.Add(esignLog);
                dbContext.Update(tuks);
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
        catch (EsignException<BeritaAcaraPerpanjanganPengoperasianTuksEsignLog> ex)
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
    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTuks)]
    public async Task<Upload> UploadFileAsync([FromForm] UploadFileDto model)
    {
        var upload = await uploadController.UploadFileAsync(model, "application/pdf");
        return upload;
    }

    [HttpGet("download/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTuks)]
    public async Task<FileStreamResult> DownloadAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }

    private async Task<long> CreateAsync(BeritaAcaraPerpanjanganPengoperasianTuks model, bool isRevision = false)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            // CLONE Tuks FROM SOURCE
            var tuksQuery = (IQueryable<Tuks>)dbContext.Set<Tuks>();
            tuksQuery = tuksController.ApplyCompleteQuery(tuksQuery);
            var tuks = await tuksQuery.AsNoTracking().FirstAsync(e => e.Id == model.FkSourceTuksId);

            tuks.LayananType = LayananType.BaPerpanjanganPengoperasianTuks;
            tuks.Status = TuksStatus.OnProgress;
            tuks.Documents = model.Tuks.Documents;

            var tuksId = await tuksController.CreateAsync(tuks, false, true, true);
            model.FkTuksId = tuksId;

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
            model.Tuks = null;
            model.SourceTuks = null;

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
            model.PerpanjanganPengoperasianTukses = [];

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

    private async Task<long> UpdateAsync(BeritaAcaraPerpanjanganPengoperasianTuks beritaAcara, BeritaAcaraPerpanjanganPengoperasianTuks model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            beritaAcara.AuditPlanDate = DateHelper.GetUtcToday(model.AuditPlanDate);
            beritaAcara.CompanyRepresentatives = model.CompanyRepresentatives;

            // CHECK APAKAH SOURCE Tuks EXISTING SAMA GA DENGAN MODEL
            if (beritaAcara.FkSourceTuksId != model.FkSourceTuksId)
            {
                if (beritaAcara.FkTuksId.HasValue)
                    await tuksController.RemoveAsync(beritaAcara.FkTuksId.Value);

                // CLONE Tuks FROM FEASIBLE Tuks
                var tuksQuery = (IQueryable<Tuks>)dbContext.Set<Tuks>();
                tuksQuery = tuksController.ApplyCompleteQuery(tuksQuery);
                var tuks = await tuksQuery.AsNoTracking().FirstAsync(e => e.Id == model.FkSourceTuksId);

                tuks.LayananType = beritaAcara.Tuks.LayananType;
                tuks.Status = beritaAcara.Tuks.Status;
                tuks.Documents = model.Tuks.Documents;

                var tuksId = await tuksController.CreateAsync(tuks, false, true, true);
                beritaAcara.FkTuksId = tuksId;
                beritaAcara.FkSourceTuksId = model.FkSourceTuksId;
            }
            else // IF SAME JUST REPLACE Tuks DOCUMENTS
            {
                var tuks = new Tuks { Id = beritaAcara.FkTuksId.Value, Documents = model.Tuks.Documents };
                await tuksController.UpdateDocumentsAsync(tuks);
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

    private async Task UpdateAuditorAsync(long id, UpdateAuditorDto model)
    {
        if (model.Document.FkUploadId == 0 || model.EmployeeIds.Count == 0)
            throw new BadRequestException("Harap lengkapi dokumen dan auditor.");

        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuks>()
            .Include(e => e.Auditors)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var documentType = BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.SuratTugasPenyelenggaraPelabuhan;

        var document = beritaAcara.Documents.FirstOrDefault(e => e.Type == documentType);
        if (document == null)
        {
            document = new BeritaAcaraPerpanjanganPengoperasianTuksDocument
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
        beritaAcara.Auditors.Clear();
        var auditors = model.EmployeeIds.Select(employeeId =>
            new BeritaAcaraPerpanjanganPengoperasianTuksAuditor
            {
                Id = 0,
                FkEmployeeId = employeeId,
                FkBeritaAcaraId = beritaAcara.Id,
                IsPortAuthority = true
            }
        );
        beritaAcara.Auditors.AddRange(auditors);

        dbContext.Update(beritaAcara);
        await dbContext.SaveChangesAsync();
    }

    private async Task UpdateConclusionAsync(long id, BeritaAcaraPerpanjanganPengoperasianTuksUpdateConclusionDto model)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuks>()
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

        beritaAcara.PortAuthorityConclusions = model.Conclusions;

        dbContext.Update(beritaAcara);
        await dbContext.SaveChangesAsync();
    }

    private async Task UpdateTuksAsync(long id, Tuks model, bool isPortAuthority)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuks>()
            .Include(e => e.Tuks)
            .Where(e => e.Id == id)
            .FirstAsync();

        Tuks toBeUpdatedTuks;

        var tuks = beritaAcara.Tuks;
        toBeUpdatedTuks = model;
        toBeUpdatedTuks.Id = tuks.Id;

        // SET NOT UPDATED Tuks PROPERTY
        toBeUpdatedTuks.DistanceFromProject = tuks.DistanceFromProject;
        toBeUpdatedTuks.PoolSize = tuks.PoolSize;
        toBeUpdatedTuks.PoolDepth = tuks.PoolDepth;
        toBeUpdatedTuks.ChannelLength = tuks.ChannelLength;
        toBeUpdatedTuks.ChannelWidth = tuks.ChannelWidth;
        toBeUpdatedTuks.ChannelDepth = tuks.ChannelDepth;
        toBeUpdatedTuks.OtherTechnicalData = tuks.OtherTechnicalData;
        toBeUpdatedTuks.SbnpFacilities = tuks.SbnpFacilities;

        await tuksController.UpdateAsync(toBeUpdatedTuks, true, true);
    }

    private async Task<BeritaAcaraPerpanjanganPengoperasianTuksStatus> ApproveVerificationAsync(long id, ApproveTaskDto model)
    {
        var hasSuratTugasPredicate = PredicateBuilder.New<BeritaAcaraPerpanjanganPengoperasianTuksDocument>(false);
        var hasLampiranPredicate = PredicateBuilder.New<BeritaAcaraPerpanjanganPengoperasianTuksDocument>(false);
        hasSuratTugasPredicate = hasSuratTugasPredicate.Or(d => d.Type == BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.SuratTugasPenyelenggaraPelabuhan);
        hasLampiranPredicate = hasLampiranPredicate.Or(d => d.Type == BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan);

        var beritaAcara = await dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuks>()
            .Include(e => e.Tuks)
            .Include(e => e.Auditors)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var hasSuratTugas = beritaAcara.Documents.Where(hasSuratTugasPredicate).Any();
        var hasLampiran = beritaAcara.Documents.Where(hasLampiranPredicate).Any();

        // CHECK AUDITOR, SURAT TUGAS
        if (model.Status == ApprovalStatus.Approve)
        {
            if (beritaAcara.Auditors.Count == 0)
                throw new BadRequestException("Harap lengkapi auditor.");
            if (!hasSuratTugas)
                throw new BadRequestException("Harap lengkapi dokumen surat tugas.");
            if (!hasLampiran)
                throw new BadRequestException("Harap lengkapi dokumen lampiran.");
        }

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = BeritaAcaraPerpanjanganPengoperasianTuksStatus.VerifiedByPortAuthority;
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

    private async Task<(BeritaAcaraPerpanjanganPengoperasianTuksDocument, BeritaAcaraPerpanjanganPengoperasianTuksEsignLog)> GenerateDocumentAsync(BeritaAcaraPerpanjanganPengoperasianTuks beritaAcara, Employee signer, string passphrase)
    {
        var request = mapper.Map<PerpanjanganPengoperasianTuksGenerateBeritaAcaraRequestDto>(beritaAcara);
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

        var documentStream = await documentService.GeneratePerpanjanganPengoperasianTuksBeritaAcaraAsync(request, 11);
        var fileName = "berita-acara-perpanjangan-pengoperasian-tuks-" + beritaAcara.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";

        List<Stream> toBeMergedDocumentStreams = [documentStream];

        var portAuthorityAttachment = await dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuksDocument>()
            .Include(e => e.Upload)
            .Where(e => e.FkEntityId == beritaAcara.Id)
            .Where(e => e.Type == BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan)
            .FirstOrDefaultAsync();

        if (portAuthorityAttachment != null)
        {
            var portAuthorityAttachmentFilePath = Path.Combine(uploadPath, portAuthorityAttachment.Upload.Url);
            var portAuthorityAttachmentStream = await storageService.ReadAsync(portAuthorityAttachmentFilePath);
            toBeMergedDocumentStreams.Add(portAuthorityAttachmentStream);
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
        var esignLog = new BeritaAcaraPerpanjanganPengoperasianTuksEsignLog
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
            throw new EsignException<BeritaAcaraPerpanjanganPengoperasianTuksEsignLog>(esignLog);

        // SAVE BASE64 FILE
        var content = Convert.FromBase64String(signResponse.Base64File);
        using (var ms = new MemoryStream(content))
        {
            var upload = await uploadController.UploadFileAsync(ms, fileName, ms.Length, UploadType.Document);
            var document = new BeritaAcaraPerpanjanganPengoperasianTuksDocument
            {
                Type = BeritaAcaraPerpanjanganPengoperasianTuksDocumentType.SuratIjin,
                FkEntityId = beritaAcara.Id,
                FkUploadId = upload.Id,
            };

            return (document, esignLog);
        }
    }

    private async Task RejectAsync(BeritaAcaraPerpanjanganPengoperasianTuks model)
    {
        await tuksController.RejectAsync(model.FkTuksId.Value);

        var company = await dbContext.Set<Company>()
            .Where(e => e.Id == model.FkOwnerId)
            .Select(e => new Company { Email = e.Email, PhoneNumber = e.PhoneNumber })
            .AsNoTracking()
            .FirstAsync();

        await mediator.Publish(new LayananRejectedEvent { Number = model.Number, LayananType = layananType, Company = company });
    }

    private async Task ReviseAsync(BeritaAcaraPerpanjanganPengoperasianTuks model)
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

    private async Task<PaginatedResult<BeritaAcaraPerpanjanganPengoperasianTuks>> GetAllByTaskAsync()
    {
        Queries["state"] = TaskState.Created;
        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        var processInstanceKeys = tasks.Select(e => long.Parse(e.ProcessInstanceKey)).ToList();

        var query = (IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks>)dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuks>();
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

        return new PaginatedResult<BeritaAcaraPerpanjanganPengoperasianTuks> { Entities = entities, Count = tasks.Count };
    }

    private async Task<BeritaAcaraPerpanjanganPengoperasianTuks> GetForValidationByIdAsync(long id)
    {
        return await dbContext.Set<BeritaAcaraPerpanjanganPengoperasianTuks>()
            .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
            .Include(e => e.Tuks).ThenInclude(e => e.NavigationDistrict)
            .Where(e => e.Id == id)
            .Select(e => new BeritaAcaraPerpanjanganPengoperasianTuks
            {
                Id = e.Id,
                Number = e.Number,
                LastStatus = e.LastStatus,
                FkOwnerId = e.FkOwnerId,
                Tuks = new Tuks
                {
                    PortAuthority = new SatuanKerja
                    {
                        Id = e.Tuks.PortAuthority.Id,
                        Code = e.Tuks.PortAuthority.Code,
                    },
                    NavigationDistrict = new SatuanKerja
                    {
                        Id = e.Tuks.NavigationDistrict.Id,
                        Code = e.Tuks.NavigationDistrict.Code,
                    },
                    FkPortAuthorityId = e.Tuks.FkPortAuthorityId,
                    FkNavigationDistrictId = e.Tuks.FkNavigationDistrictId
                }
            })
            .AsNoTracking()
            .FirstAsync();
    }

    protected override Task<IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks>> ApplyQueryAsync(IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks> query)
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
            query = query.Where(e => e.LastStatus == (BeritaAcaraPerpanjanganPengoperasianTuksStatus)Enum.Parse(typeof(BeritaAcaraPerpanjanganPengoperasianTuksStatus), lastStatus));

        var key = GetQueryString<string>("key");
        if (!string.IsNullOrWhiteSpace(key))
            query = query.Where(e => e.Key == key);

        var keywords = GetQueryString<string>("keywords");
        if (!string.IsNullOrWhiteSpace(keywords))
            query = query.Where(e => EF.Functions.ILike(e.Number, "%" + keywords + "%")
                || EF.Functions.ILike(e.Tuks.Region.Name, "%" + keywords + "%"));

        query = ApplyRoleFilter(query);

        query = query.AsNoTracking();

        return base.ApplyQueryAsync(query);
    }

    protected IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks> ApplyRoleFilter(IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks> query)
    {
        var nib = userResolverService.GetNib();
        var isAdmin = userResolverService.IsAdministrator();

        if (!string.IsNullOrWhiteSpace(nib))
            query = query.Where(e => e.FkOwnerId == nib);
        else if (!isAdmin)
            query = query.Where(e => e.LastStatus != null); // FOR OTHER ROLE, FILTER IF HAVE STATUS

        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();

        var isPortAuthorityHead = userResolverService.IsPortAuthorityHead();
        if (isPortAuthorityHead)
            query = query.Where(e => e.Tuks.PortAuthority.Code == satuanKerjaCode);

        return query;
    }

    protected IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks> ApplyCompleteQuery(IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks> query)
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

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Auditors).ThenInclude(e => e.Employee);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks> ApplyViewQuery(IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Auditors).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks> ApplyEditQuery(IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks> query)
    {
        query = query
            .Include(e => e.Documents)
            .Include(e => e.Tuks).ThenInclude(e => e.Documents)
            .Include(e => e.Tuks).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks> ApplyListQuery(IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Tuks).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks> ApplyTaskListQuery(IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks> query)
    {
        query = query
            .Include(e => e.Tuks)
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Auditors.OrderByDescending(a => a.IsPortAuthority)).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks> ApplyReportQuery(IQueryable<BeritaAcaraPerpanjanganPengoperasianTuks> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Checklists)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.SourceTuks).ThenInclude(e => e.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
            .Include(e => e.SourceTuks).ThenInclude(e => e.Terminal)
            .Include(e => e.SourceTuks).ThenInclude(e => e.PortAuthority)
            .Include(e => e.SourceTuks).ThenInclude(e => e.NavigationDistrict)
            .Include(e => e.SourceTuks).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.SourceTuks).ThenInclude(e => e.ProjectRegion).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.SourceTuks).ThenInclude(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
            .Include(e => e.SourceTuks).ThenInclude(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
            .Include(e => e.SourceTuks).ThenInclude(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Type)
            .Include(e => e.SourceTuks).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.SourceTuks).ThenInclude(e => e.TuksKblis).ThenInclude(e => e.Kbli)
            .Include(e => e.SourceTuks).ThenInclude(e => e.BreakWaterCoordinates)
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
            .Include(e => e.Auditors).ThenInclude(e => e.Employee);

        query = query.AsSplitQuery();

        return query;
    }
}
