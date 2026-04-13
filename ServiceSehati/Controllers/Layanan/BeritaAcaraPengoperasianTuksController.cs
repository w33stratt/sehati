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
using Model.Layanan.TUKS.Base;
using Model.Layanan.TUKS.Pengoperasian;
using Model.Layanan.TUKS.Pengoperasian.Dto;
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
[Route("api/v1/tuks/pengoperasian/berita-acara")]
[Authorize(Policy = "Bearer")]
public class BeritaAcaraPengoperasianTuksController : CrudControllerAsync<BeritaAcaraPengoperasianTuks, long>
{
    private readonly ILogger<BeritaAcaraPengoperasianTuksController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly UserResolverService userResolverService;
    private readonly IDocumentService documentService;
    private readonly IMapper mapper;
    private readonly IMediator mediator;
    private readonly IStorageService storageService;

    private readonly TuksController tuksController;
    private readonly SehatiUploadController uploadController;
    private readonly string uploadPath = "Assets/Tuks/Public";
    private readonly LayananType layananType = LayananType.BaPengoperasianTuks;

    private readonly ILayananService<
        BeritaAcaraPengoperasianTuks,
        BeritaAcaraPengoperasianTuksStatus,
        BeritaAcaraPengoperasianTuksTransaction,
        BeritaAcaraPengoperasianTuksNote
        > layananService;

    private readonly ILayananChecklistService<BeritaAcaraPengoperasianTuks, BeritaAcaraPengoperasianTuksChecklist> layananChecklistService;

    public BeritaAcaraPengoperasianTuksController(
        SehatiDbContext dbContext,
        ILogger<BeritaAcaraPengoperasianTuksController> logger,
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
            BeritaAcaraPengoperasianTuks,
            BeritaAcaraPengoperasianTuksStatus,
            BeritaAcaraPengoperasianTuksTransaction,
            BeritaAcaraPengoperasianTuksNote
            >(layananType);

        layananChecklistService = layananChecklistServiceFactory.Create<
          BeritaAcaraPengoperasianTuks,
          BeritaAcaraPengoperasianTuksChecklist
          >(LayananType.BaPengoperasianTuks);
    }

    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTuks)]
    public override Task<IList<BeritaAcaraPengoperasianTuks>> GetAllAsync()
    {
        return base.GetAllAsync();
    }

    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTuks)]
    public override Task<BeritaAcaraPengoperasianTuks> GetAsync(long id)
    {
        return base.GetAsync(id);
    }

    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTuks)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    public override async Task<long> PostAsync([FromBody] BeritaAcaraPengoperasianTuks model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var tuksAuthorizationResult = await authorizationService.AuthorizeAsync(User, model.Tuks, new ManageModelHasCompanyRequirement());
        if (!tuksAuthorizationResult.Succeeded)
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

    public override async Task<long> PutAsync([FromBody] BeritaAcaraPengoperasianTuks model)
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

        var beritaAcara = await dbContext.Set<BeritaAcaraPengoperasianTuks>()
            .Include(e => e.Tuks)
            .Include(e => e.Documents)
            .Where(e => e.Id == model.Id)
            .FirstAsync();

        if (beritaAcara.LastStatus == BeritaAcaraPengoperasianTuksStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (beritaAcara.LastStatus == BeritaAcaraPengoperasianTuksStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        var beritaAcaraId = await UpdateAsync(beritaAcara, model);
        return beritaAcaraId;
    }

    public override async Task<long> DeleteAsync(long id)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPengoperasianTuks>()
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
    public async Task<List<BeritaAcaraPengoperasianTuks>> GetAllFeasibleForPermitAsync()
    {
        var query = (IQueryable<BeritaAcaraPengoperasianTuks>)dbContext.Set<BeritaAcaraPengoperasianTuks>();
        query = query.Include(e => e.PengoperasianTukses);
        query = ApplyListQuery(query);
        query = query.Where(e => e.Tuks.InvalidatedDate == null && e.Tuks.Status == TuksStatus.Final);
        query = query.Where(e => e.PengoperasianTukses.Count == 0 || e.PengoperasianTukses.All(pt => pt.LastStatus == PengoperasianTuksStatus.Rejected));
        query = ApplyRoleFilter(query);
        return await query.ToListAsync();
    }

    [HttpGet("{id}/note")]
    public async Task<IList<BeritaAcaraPengoperasianTuksNote>> GetAllNotesAsync(long id)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPengoperasianTuksRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var nib = userResolverService.GetNib();
        return await layananService.GetAllNotesAsync(id, string.IsNullOrWhiteSpace(nib) ? null : true);
    }

    [HttpPost("{id}/note")]
    public async Task<BeritaAcaraPengoperasianTuksNote> CreateNoteAsync(long id, [FromBody] BeritaAcaraPengoperasianTuksNote model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPengoperasianTuksInternalRequirement());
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
    public async Task<List<BeritaAcaraPengoperasianTuksChecklist>> GetAllChecklistsAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageBeritaAcaraPengoperasianTuksRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        return await layananChecklistService.GetAllChecklistsAsync(id);
    }

    [HttpPost("{id}/checklist")]
    public async Task<IActionResult> UpdateChecklistsAsync(long id, [FromBody] List<BeritaAcaraPengoperasianTuksChecklist> checklists)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageBeritaAcaraPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await layananChecklistService.UpdateChecklistsAsync(id, checklists);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpGet("{id}/preview")]
    public async Task<FileStreamResult> PreviewAsync(long id)
    {
        var beritaAcaraQuery = (IQueryable<BeritaAcaraPengoperasianTuks>)dbContext.Set<BeritaAcaraPengoperasianTuks>();
        beritaAcaraQuery = ApplyReportQuery(beritaAcaraQuery);
        beritaAcaraQuery = beritaAcaraQuery.AsNoTracking();
        var beritaAcara = await beritaAcaraQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var request = mapper.Map<PengoperasianTuksGenerateBeritaAcaraRequestDto>(beritaAcara);
        var documentStream = await documentService.GeneratePengoperasianTuksBeritaAcaraAsync(request, 11);
        return new FileStreamResult(documentStream, "application/pdf");
    }

    [HttpGet("{id}/transaction/last")]
    public async Task<BeritaAcaraPengoperasianTuksTransaction> GetLastTransactionAsync(long id)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPengoperasianTuksRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var statuses = GetQueryStrings<int>("st");
        var transaction = await dbContext.Set<BeritaAcaraPengoperasianTuksTransaction>()
            .Where(e => e.FkEntityId == id && statuses.Contains((int)e.Status))
            .OrderByDescending(e => e.Id)
            .AsNoTracking()
            .FirstOrDefaultAsync();

        return transaction;
    }

    [HttpGet("task/port-authority/assign-audit-date")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<PaginatedResult<BeritaAcaraPengoperasianTuks>> GetAllAssignAuditDateTasksAsync()
    {
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdministrator = userResolverService.IsAdministrator();
        if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
            Queries["portAuthorityCode"] = satuanKerjaCode;

        Queries["taskDefinitionId"] = BeritaAcaraPengoperasianTuksTask.AssignAuditDate;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/port-authority/verification")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<PaginatedResult<BeritaAcaraPengoperasianTuks>> GetAllPortAuthorityVerificationTasksAsync()
    {
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdministrator = userResolverService.IsAdministrator();
        if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
            Queries["portAuthorityCode"] = satuanKerjaCode;

        Queries["taskDefinitionId"] = BeritaAcaraPengoperasianTuksTask.PortAuthorityVerification;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/port-authority/approval")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<PaginatedResult<BeritaAcaraPengoperasianTuks>> GetAllPortAuthorityApprovalTasksAsync()
    {
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdministrator = userResolverService.IsAdministrator();
        if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
            Queries["portAuthorityCode"] = satuanKerjaCode;

        Queries["taskDefinitionId"] = BeritaAcaraPengoperasianTuksTask.PortAuthorityApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("{id}/submit")]
    public async Task<long> SubmitAsync(long id)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPengoperasianTuks>()
            .Include(e => e.Owner)
            .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (beritaAcara.ProcessInstanceKey != null)
            throw new BadRequestException("Permohonan ini sudah diajukan.");
        if (beritaAcara.LastStatus == BeritaAcaraPengoperasianTuksStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        IProcessInstanceResponse response = null;

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            beritaAcara.Number = string.IsNullOrWhiteSpace(beritaAcara.Number)
               ? await layananService.GetNumberAsync(LayananType.BaPengoperasianTuks, beritaAcara.Tuks.PortAuthority.Code, false)
               : beritaAcara.Number;

            var variables = new Dictionary<string, object>
            {
                { "id", id },
                { "type", LayananType.BaPengoperasianTuks },
                { "number", beritaAcara.Number },
                { "nib", beritaAcara.FkCompanyId },
                { "port_authority_code", beritaAcara.Tuks.PortAuthority.Code },
            };

            response = await layananService.StartWorkflowInstance(SehatiBpmn.BeritaAcaraPengoperasianTuks, JsonConvert.SerializeObject(variables));

            beritaAcara.PermitNumber = null;
            beritaAcara.SubmissionDate = DateTime.UtcNow;
            beritaAcara.ProcessInstanceKey = response.ProcessInstanceKey;
            beritaAcara.ProcessInstanceVersion = response.Version;
            beritaAcara.LastStatus = BeritaAcaraPengoperasianTuksStatus.Submitted;

            var trans = layananService.GetTransactionModel(beritaAcara, BeritaAcaraPengoperasianTuksStatus.Submitted);

            dbContext.Add(trans);
            dbContext.Update(beritaAcara);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            await mediator.Publish(new LayananSubmittedEvent { Number = beritaAcara.Number, LayananType = layananType, Company = beritaAcara.Owner });
            await mediator.Publish(new TuksTaskAssignedEvent { Number = beritaAcara.Number, LayananType = layananType, NextStatusNumber = (int)BeritaAcaraPengoperasianTuksStatus.AuditDateAssigned, SatuanKerjaCode = beritaAcara.Tuks.PortAuthority.Code });
            await mediator.Publish(new LayananTaskEvent { Number = beritaAcara.Number, ApplicantId = beritaAcara.FkOwnerId, LayananType = layananType, Status = ((int)BeritaAcaraPengoperasianTuksStatus.Submitted).ToString(), SatuanKerjaCodes = [beritaAcara.Tuks.PortAuthority.Code] });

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
        var beritaAcara = await dbContext.Set<BeritaAcaraPengoperasianTuks>()
            .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (beritaAcara.LastStatus == BeritaAcaraPengoperasianTuksStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (beritaAcara.LastStatus == BeritaAcaraPengoperasianTuksStatus.Rejected)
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
        var beritaAcara = await dbContext.Set<BeritaAcaraPengoperasianTuks>()
            .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && beritaAcara.AuditDate == null)
            throw new BadRequestException("Harap isi tanggal audit.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = BeritaAcaraPengoperasianTuksStatus.AuditDateAssigned;
            await layananService.ApprovalSimpleAsync(beritaAcara, model, defaultStatus, null, ReviseAsync, RejectAsync);
            await transaction.CommitAsync();

            await mediator.Publish(new TuksTaskAssignedEvent { Number = beritaAcara.Number, LayananType = layananType, NextStatusNumber = (int)BeritaAcaraPengoperasianTuksStatus.VerifiedByPortAuthority, SatuanKerjaCode = beritaAcara.Tuks.PortAuthority.Code });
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
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await UpdateAuditorAsync(id, model);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/port-authority/test-vessel")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> UpdateTestVesselPortAuthorityAsync(long id, [FromBody] BeritaAcaraPengoperasianTuksUpdateConclusionDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await UpdateTestVesselAsync(id, model);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/port-authority/conclusion")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> UpdateConclusionPortAuthorityAsync(long id, [FromBody] BeritaAcaraPengoperasianTuksUpdateConclusionDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var allowedDocumentTypes = new List<BeritaAcaraPengoperasianTuksDocumentType> {
            BeritaAcaraPengoperasianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan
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
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await UpdateTuksAsync(id, model);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/port-authority/approve-verification")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> ApproveVerificationPortAuthorityAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPengoperasianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var status = await ApproveVerificationAsync(id, model);

        await mediator.Publish(new TuksTaskAssignedEvent { Number = beritaAcara.Number, LayananType = layananType, NextStatusNumber = (int)BeritaAcaraPengoperasianTuksStatus.Finished, SatuanKerjaCode = beritaAcara.Tuks.PortAuthority.Code });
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

        var beritaAcaraQuery = (IQueryable<BeritaAcaraPengoperasianTuks>)dbContext.Set<BeritaAcaraPengoperasianTuks>();
        beritaAcaraQuery = ApplyReportQuery(beritaAcaraQuery);
        var beritaAcara = await beritaAcaraQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPengoperasianTuksInternalRequirement());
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
            var defaultStatus = BeritaAcaraPengoperasianTuksStatus.Finished;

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
                beritaAcara.PermitNumber = await layananService.GetNumberAsync(LayananType.BaPengoperasianTuks, beritaAcara.Tuks.PortAuthority.Code, true);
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
        catch (EsignException<BeritaAcaraPengoperasianTuksEsignLog> ex)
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

    private async Task<long> CreateAsync(BeritaAcaraPengoperasianTuks model, bool isRevision = false)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var sourceTuksQuery = (IQueryable<Tuks>)dbContext.Set<Tuks>();
            sourceTuksQuery = tuksController.ApplyCompleteQuery(sourceTuksQuery);
            var sourceTuks = await sourceTuksQuery
                .AsNoTracking()
                .FirstAsync(e => e.Id == model.FkSourceTuksId);

            if (!model.IsPartial) // FULL
            {
                sourceTuks.LayananType = LayananType.BaPengoperasianTuks;
                sourceTuks.Status = TuksStatus.OnProgress;
                sourceTuks.Documents = model.Tuks.Documents;

                var tuksId = await tuksController.CreateAsync(sourceTuks, false, true, true);
                model.FkTuksId = tuksId;
            }
            else
            {
                var tuks = model.Tuks;
                tuks.Key = sourceTuks.Key;
                tuks.LayananType = LayananType.BaPengoperasianTuks;
                tuks.Status = TuksStatus.OnProgress;

                tuks.SbnpFacilities = sourceTuks.SbnpFacilities;
                tuks.NearestPublicInterestTuksCompany = sourceTuks.NearestPublicInterestTuksCompany;
                tuks.NearestPublicInterestTuksDistance = sourceTuks.NearestPublicInterestTuksDistance;
                tuks.NearestSimilarCommodityTuksCompany = sourceTuks.NearestSimilarCommodityTuksCompany;
                tuks.NearestSimilarCommodityTuksDistance = sourceTuks.NearestSimilarCommodityTuksDistance;

                var tuksId = await tuksController.CreateAsync(tuks, false, true, true);
                model.FkTuksId = tuksId;
            }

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
            model.PengoperasianTukses = [];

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

    private async Task<long> UpdateAsync(BeritaAcaraPengoperasianTuks beritaAcara, BeritaAcaraPengoperasianTuks model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            beritaAcara.FkSourceTuksId = model.FkSourceTuksId;
            beritaAcara.AuditPlanDate = DateHelper.GetUtcToday(model.AuditPlanDate);
            beritaAcara.CompanyRepresentatives = model.CompanyRepresentatives;
            beritaAcara.IsPartial = model.IsPartial;

            var sourceTuksQuery = (IQueryable<Tuks>)dbContext.Set<Tuks>();
            sourceTuksQuery = tuksController.ApplyCompleteQuery(sourceTuksQuery);
            var sourceTuks = await sourceTuksQuery
                .AsNoTracking()
                .FirstAsync(e => e.Id == model.FkSourceTuksId);

            if (!model.IsPartial)
            {
                if (beritaAcara.FkTuksId.HasValue)
                    await tuksController.RemoveAsync(beritaAcara.FkTuksId.Value);

                // CLONE Tuks FROM SOURCE Tuks
                sourceTuks.LayananType = LayananType.BaPengoperasianTuks;
                sourceTuks.Status = TuksStatus.OnProgress;
                sourceTuks.Documents = model.Tuks.Documents;

                var tuksId = await tuksController.CreateAsync(sourceTuks, false, true, true);
                beritaAcara.FkTuksId = tuksId;
            }
            else
            {
                model.Tuks.Key = beritaAcara.Tuks.Key;
                model.Tuks.LayananType = beritaAcara.Tuks.LayananType;
                model.Tuks.Status = beritaAcara.Tuks.Status;

                model.Tuks.SbnpFacilities = beritaAcara.Tuks.SbnpFacilities;
                model.Tuks.NearestPublicInterestTuksCompany = beritaAcara.Tuks.NearestPublicInterestTuksCompany;
                model.Tuks.NearestPublicInterestTuksDistance = beritaAcara.Tuks.NearestPublicInterestTuksDistance;
                model.Tuks.NearestSimilarCommodityTuksCompany = beritaAcara.Tuks.NearestSimilarCommodityTuksCompany;
                model.Tuks.NearestSimilarCommodityTuksDistance = beritaAcara.Tuks.NearestSimilarCommodityTuksDistance;

                await tuksController.UpdateAsync(model.Tuks, true, true);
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

        var beritaAcara = await dbContext.Set<BeritaAcaraPengoperasianTuks>()
            .Include(e => e.Auditors)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var documentType = BeritaAcaraPengoperasianTuksDocumentType.SuratTugasPenyelenggaraPelabuhan;

        var document = beritaAcara.Documents.FirstOrDefault(e => e.Type == documentType);
        if (document == null)
        {
            document = new BeritaAcaraPengoperasianTuksDocument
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
            new BeritaAcaraPengoperasianTuksAuditor
            {
                Id = 0,
                FkEmployeeId = employeeId,
                FkBeritaAcaraId = beritaAcara.Id,
                IsPortAuthority = true,
            }
        );
        beritaAcara.Auditors.AddRange(auditors);

        dbContext.Update(beritaAcara);
        await dbContext.SaveChangesAsync();
    }

    private async Task UpdateTestVesselAsync(long id, BeritaAcaraPengoperasianTuksUpdateConclusionDto model)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPengoperasianTuks>()
            .Where(e => e.Id == id)
            .FirstAsync();

        beritaAcara.CastOffTestVesselName = model.CastOffTestVesselName;
        beritaAcara.CastOffTestVesselWeight = model.CastOffTestVesselWeight;
        beritaAcara.CastOffTestVesselLength = model.CastOffTestVesselLength;
        beritaAcara.CastOffTestVesselDraft = model.CastOffTestVesselDraft;

        dbContext.Update(beritaAcara);
        await dbContext.SaveChangesAsync();
    }

    private async Task UpdateConclusionAsync(long id, BeritaAcaraPengoperasianTuksUpdateConclusionDto model)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPengoperasianTuks>()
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
        beritaAcara.PartialReason = model.PartialReason;

        dbContext.Update(beritaAcara);
        await dbContext.SaveChangesAsync();
    }

    private async Task UpdateTuksAsync(long id, Tuks model)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPengoperasianTuks>()
            .Include(e => e.Tuks)
            .Where(e => e.Id == id)
            .FirstAsync();

        Tuks toBeUpdatedTuks;

        var tuks = beritaAcara.Tuks;
        toBeUpdatedTuks = model;
        toBeUpdatedTuks.Id = tuks.Id;

        // SET NOT UPDATED Tuks PROPERTY
        toBeUpdatedTuks.PoolSize = tuks.PoolSize;
        toBeUpdatedTuks.PoolDepth = tuks.PoolDepth;
        toBeUpdatedTuks.ChannelLength = tuks.ChannelLength;
        toBeUpdatedTuks.ChannelWidth = tuks.ChannelWidth;
        toBeUpdatedTuks.ChannelDepth = tuks.ChannelDepth;
        toBeUpdatedTuks.OtherTechnicalData = tuks.OtherTechnicalData;
        toBeUpdatedTuks.SbnpFacilities = tuks.SbnpFacilities;
        toBeUpdatedTuks.DistanceFromProject = tuks.DistanceFromProject;

        await tuksController.UpdateAsync(toBeUpdatedTuks, true, true);
    }

    private async Task<BeritaAcaraPengoperasianTuksStatus> ApproveVerificationAsync(long id, ApproveTaskDto model)
    {
        var hasSuratTugasPredicate = PredicateBuilder.New<BeritaAcaraPengoperasianTuksDocument>(false);
        var hasLampiranPredicate = PredicateBuilder.New<BeritaAcaraPengoperasianTuksDocument>(false);
        hasSuratTugasPredicate = hasSuratTugasPredicate.Or(d => d.Type == BeritaAcaraPengoperasianTuksDocumentType.SuratTugasPenyelenggaraPelabuhan);
        hasLampiranPredicate = hasLampiranPredicate.Or(d => d.Type == BeritaAcaraPengoperasianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan);

        var beritaAcara = await dbContext.Set<BeritaAcaraPengoperasianTuks>()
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
            if (string.IsNullOrEmpty(beritaAcara.CastOffTestVesselName))
                throw new BadRequestException("Harap lengkapi Form Data Kapal Ujicoba.");
        }

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = BeritaAcaraPengoperasianTuksStatus.VerifiedByPortAuthority;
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

    private async Task<(BeritaAcaraPengoperasianTuksDocument, BeritaAcaraPengoperasianTuksEsignLog)> GenerateDocumentAsync(BeritaAcaraPengoperasianTuks beritaAcara, Employee signer, string passphrase)
    {
        var request = mapper.Map<PengoperasianTuksGenerateBeritaAcaraRequestDto>(beritaAcara);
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

        var documentStream = await documentService.GeneratePengoperasianTuksBeritaAcaraAsync(request, 11);
        var fileName = "berita-acara-pengoperasian-tuks-" + beritaAcara.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";

        List<Stream> toBeMergedDocumentStreams = [documentStream];

        var portAuthorityAttachment = await dbContext.Set<BeritaAcaraPengoperasianTuksDocument>()
            .Include(e => e.Upload)
            .Where(e => e.FkEntityId == beritaAcara.Id)
            .Where(e => e.Type == BeritaAcaraPengoperasianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan)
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
        var esignLog = new BeritaAcaraPengoperasianTuksEsignLog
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
            throw new EsignException<BeritaAcaraPengoperasianTuksEsignLog>(esignLog);

        // SAVE BASE64 FILE
        var content = Convert.FromBase64String(signResponse.Base64File);
        using (var ms = new MemoryStream(content))
        {
            var upload = await uploadController.UploadFileAsync(ms, fileName, ms.Length, UploadType.Document);
            var document = new BeritaAcaraPengoperasianTuksDocument
            {
                Type = BeritaAcaraPengoperasianTuksDocumentType.SuratIjin,
                FkEntityId = beritaAcara.Id,
                FkUploadId = upload.Id,
            };

            return (document, esignLog);
        }
    }

    private async Task RejectAsync(BeritaAcaraPengoperasianTuks model)
    {
        await tuksController.RejectAsync(model.FkTuksId.Value);

        var company = await dbContext.Set<Company>()
            .Where(e => e.Id == model.FkOwnerId)
            .Select(e => new Company { Email = e.Email, PhoneNumber = e.PhoneNumber })
            .AsNoTracking()
            .FirstAsync();

        await mediator.Publish(new LayananRejectedEvent { Number = model.Number, LayananType = layananType, Company = company });
    }

    private async Task ReviseAsync(BeritaAcaraPengoperasianTuks model)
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

    private async Task<PaginatedResult<BeritaAcaraPengoperasianTuks>> GetAllByTaskAsync()
    {
        Queries["state"] = TaskState.Created;
        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        var processInstanceKeys = tasks.Select(e => long.Parse(e.ProcessInstanceKey)).ToList();

        var query = (IQueryable<BeritaAcaraPengoperasianTuks>)dbContext.Set<BeritaAcaraPengoperasianTuks>();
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

        return new PaginatedResult<BeritaAcaraPengoperasianTuks> { Entities = entities, Count = tasks.Count };
    }

    private async Task<BeritaAcaraPengoperasianTuks> GetForValidationByIdAsync(long id)
    {
        return await dbContext.Set<BeritaAcaraPengoperasianTuks>()
            .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
            .Include(e => e.Tuks).ThenInclude(e => e.NavigationDistrict)
            .Where(e => e.Id == id)
            .Select(e => new BeritaAcaraPengoperasianTuks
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

    protected override Task<IQueryable<BeritaAcaraPengoperasianTuks>> ApplyQueryAsync(IQueryable<BeritaAcaraPengoperasianTuks> query)
    {
        var queryType = GetQueryString<string>("queryType");
        if (queryType == "full")
            query = ApplyCompleteQuery(query);
        else if (queryType == "view")
            query = ApplyViewQuery(query);
        else if (queryType == "list")
            query = ApplyListQuery(query);
        else if (queryType == "task")
            query = ApplyTaskListQuery(query);

        var lastStatus = GetQueryString<string>("lastStatus");
        if (!string.IsNullOrWhiteSpace(lastStatus))
            query = query.Where(e => e.LastStatus == (BeritaAcaraPengoperasianTuksStatus)Enum.Parse(typeof(BeritaAcaraPengoperasianTuksStatus), lastStatus));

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

    protected IQueryable<BeritaAcaraPengoperasianTuks> ApplyRoleFilter(IQueryable<BeritaAcaraPengoperasianTuks> query)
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

    protected IQueryable<BeritaAcaraPengoperasianTuks> ApplyCompleteQuery(IQueryable<BeritaAcaraPengoperasianTuks> query)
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

    protected IQueryable<BeritaAcaraPengoperasianTuks> ApplyViewQuery(IQueryable<BeritaAcaraPengoperasianTuks> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Auditors).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<BeritaAcaraPengoperasianTuks> ApplyListQuery(IQueryable<BeritaAcaraPengoperasianTuks> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Tuks).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<BeritaAcaraPengoperasianTuks> ApplyTaskListQuery(IQueryable<BeritaAcaraPengoperasianTuks> query)
    {
        query = query
            .Include(e => e.Tuks)
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Auditors.OrderByDescending(a => a.IsPortAuthority)).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<BeritaAcaraPengoperasianTuks> ApplyReportQuery(IQueryable<BeritaAcaraPengoperasianTuks> query)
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
