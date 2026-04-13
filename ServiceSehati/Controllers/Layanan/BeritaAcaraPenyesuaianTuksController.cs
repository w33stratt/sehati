using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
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
using Model.Layanan.TUKS.Base;
using Model.Layanan.TUKS.Penyesuaian;
using Model.Layanan.TUKS.Penyesuaian.Dto;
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
using Zeebe.Client.Api.Responses;

namespace ServiceSehati.Controllers.Layanan;

[Produces("application/json")]
[Route("api/v1/tuks/penyesuaian/berita-acara")]
[Authorize(Policy = "Bearer")]
public class BeritaAcaraPenyesuaianTuksController : CrudControllerAsync<BeritaAcaraPenyesuaianTuks, long>
{
    private readonly ILogger<BeritaAcaraPenyesuaianTuksController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly UserResolverService userResolverService;
    private readonly IDocumentService documentService;
    private readonly IMapper mapper;
    private readonly IMediator mediator;
    private readonly IStorageService storageService;
    private readonly IOssService externalOssService;

    private readonly TuksController tuksController;
    private readonly SehatiUploadController uploadController;
    private readonly string uploadPath = "Assets/Tuks/Public";
    private readonly LayananType layananType = LayananType.BaPenyesuaianTuks;

    private readonly ILayananService<
        BeritaAcaraPenyesuaianTuks,
        BeritaAcaraPenyesuaianTuksStatus,
        BeritaAcaraPenyesuaianTuksTransaction,
        BeritaAcaraPenyesuaianTuksNote
        > layananService;

    private readonly ILayananChecklistService<
        BeritaAcaraPenyesuaianTuks,
        BeritaAcaraPenyesuaianTuksChecklist
        > layananChecklistService;

    public BeritaAcaraPenyesuaianTuksController(
        SehatiDbContext dbContext,
        ILogger<BeritaAcaraPenyesuaianTuksController> logger,
        IAuthorizationService authorizationService,
        UserResolverService userResolverService,
        IDocumentService documentService,
        IMapper mapper,
        IMediator mediator,
        IStorageService storageService,
        TuksController tuksController,
        SehatiUploadController uploadController,
        LayananServiceFactory layananServiceFactory,
        LayananChecklistServiceFactory layananChecklistServiceFactory,
        IOssService externalOssService
    ) : base(dbContext)
    {
        this.logger = logger;
        this.authorizationService = authorizationService;
        this.userResolverService = userResolverService;
        this.documentService = documentService;
        this.mapper = mapper;
        this.mediator = mediator;
        this.storageService = storageService;
        this.externalOssService = externalOssService;

        this.tuksController = tuksController;
        this.uploadController = uploadController;
        this.uploadController.uploadPath = uploadPath;

        layananService = layananServiceFactory.Create<
            BeritaAcaraPenyesuaianTuks,
            BeritaAcaraPenyesuaianTuksStatus,
            BeritaAcaraPenyesuaianTuksTransaction,
            BeritaAcaraPenyesuaianTuksNote
            >(layananType);

        layananChecklistService = layananChecklistServiceFactory.Create<
            BeritaAcaraPenyesuaianTuks,
            BeritaAcaraPenyesuaianTuksChecklist
            >(layananType);
    }

    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTuks)]
    public override Task<IList<BeritaAcaraPenyesuaianTuks>> GetAllAsync()
    {
        return base.GetAllAsync();
    }

    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTuks)]
    public override async Task<BeritaAcaraPenyesuaianTuks> GetAsync(long id)
    {
        var result = await base.GetAsync(id);
        return result;
    }

    [Authorize(Policy = SehatiPrivilege.ReadBeritaAcaraTuks)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    public override async Task<long> PostAsync([FromBody] BeritaAcaraPenyesuaianTuks model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var tuksAuthorizationResult = await authorizationService.AuthorizeAsync(User, model.Tuks, new ManageModelHasCompanyRequirement());
        if (!tuksAuthorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.FkSourceTuksId.HasValue)
        {
            Tuks sourceTuks;
            if ((model.Category & PenyesuaianTuksCategory.PemindahanAset) > 0)
            {
                sourceTuks = await dbContext.Set<PemindahanTuks>()
                    .Where(e => e.Token == model.PemindahanAsetToken)
                    .Select(e => new Tuks { Id = e.Id, FkOwnerId = model.FkOwnerId })
                    .AsNoTracking()
                    .FirstAsync();
            }
            else
            {
                sourceTuks = await dbContext.Set<Tuks>()
                    .Where(e => e.Id == model.FkSourceTuksId)
                    .Select(e => new Tuks { Id = e.Id, FkOwnerId = e.FkOwnerId })
                    .AsNoTracking()
                    .FirstAsync();
            }

            var sourceTuksAuthorizationResult = await authorizationService.AuthorizeAsync(User, sourceTuks, new ManageModelHasCompanyRequirement());
            if (!sourceTuksAuthorizationResult.Succeeded)
                throw new ForbiddenException();
        }

        if (model.FkSourceTersusId.HasValue)
        {
            var sourceTersus = await dbContext.Set<Tersus>()
                .Where(e => e.Id == model.FkSourceTersusId)
                .Select(e => new Tersus { Id = e.Id, FkOwnerId = e.FkOwnerId })
                .AsNoTracking()
                .FirstAsync();

            var sourceTersusAuthorizationResult = await authorizationService.AuthorizeAsync(User, sourceTersus, new ManageModelHasCompanyRequirement());
            if (!sourceTersusAuthorizationResult.Succeeded)
                throw new ForbiddenException();
        }

        var category = model.Category;
        if ((category & PenyesuaianTuksCategory.GarisPantaiMenjadiTuks) > 0 && category != PenyesuaianTuksCategory.GarisPantaiMenjadiTuks)
            throw new BadRequestException("Garis pantai menjadi TUKS harus berjalan sendiri.");
        if ((category & PenyesuaianTuksCategory.PemindahanAset) > 0 && category != PenyesuaianTuksCategory.PemindahanAset)
            throw new BadRequestException("Pemindahan aset harus berjalan sendiri.");
        if ((category & PenyesuaianTuksCategory.TersusMenjadiTuks) > 0 && category != PenyesuaianTuksCategory.TersusMenjadiTuks)
            throw new BadRequestException("Tersus menjadi TUKS harus berjalan sendiri.");
        if ((category & PenyesuaianTuksCategory.Penyesuaian) > 0 && category != PenyesuaianTuksCategory.Penyesuaian)
            throw new BadRequestException("Kategori Penyesuaian TUKS harus berjalan sendiri.");

        var beritaAcaraId = await CreateAsync(model);
        return beritaAcaraId;
    }

    public override async Task<long> PutAsync([FromBody] BeritaAcaraPenyesuaianTuks model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.FkSourceTuksId.HasValue)
        {
            Tuks sourceTuks;
            if ((model.Category & PenyesuaianTuksCategory.PemindahanAset) > 0)
            {
                sourceTuks = await dbContext.Set<PemindahanTuks>()
                    .Where(e => e.Token == model.PemindahanAsetToken)
                    .Select(e => new Tuks { Id = e.Id, FkOwnerId = model.FkOwnerId })
                    .AsNoTracking()
                    .FirstAsync();
            }
            else
            {
                sourceTuks = await dbContext.Set<Tuks>()
                    .Where(e => e.Id == model.FkSourceTuksId)
                    .Select(e => new Tuks { Id = e.Id, FkOwnerId = e.FkOwnerId })
                    .AsNoTracking()
                    .FirstAsync();
            }

            var sourceTuksAuthorizationResult = await authorizationService.AuthorizeAsync(User, sourceTuks, new ManageModelHasCompanyRequirement());
            if (!sourceTuksAuthorizationResult.Succeeded)
                throw new ForbiddenException();
        }

        if (model.FkSourceTersusId.HasValue)
        {
            var sourceTersus = await dbContext.Set<Tersus>()
                .Where(e => e.Id == model.FkSourceTersusId)
                .Select(e => new Tersus { Id = e.Id, FkOwnerId = e.FkOwnerId })
                .AsNoTracking()
                .FirstAsync();

            var sourceTersusAuthorizationResult = await authorizationService.AuthorizeAsync(User, sourceTersus, new ManageModelHasCompanyRequirement());
            if (!sourceTersusAuthorizationResult.Succeeded)
                throw new ForbiddenException();
        }

        if (model.FkTuksId != model.Tuks.Id)
            throw new ForbiddenException();

        var existingTuks = await dbContext.Set<Tuks>()
            .Where(e => e.Id == model.FkTuksId)
            .Select(e => new Tuks { Id = e.Id, FkOwnerId = e.FkOwnerId })
            .FirstAsync();

        var tuksAuthorizationResult = await authorizationService.AuthorizeAsync(User, existingTuks, new ManageModelHasCompanyRequirement());
        if (!tuksAuthorizationResult.Succeeded)
            throw new ForbiddenException();

        var category = model.Category;
        if ((category & PenyesuaianTuksCategory.GarisPantaiMenjadiTuks) > 0 && category != PenyesuaianTuksCategory.GarisPantaiMenjadiTuks)
            throw new BadRequestException("Garis pantai menjadi TUKS harus berjalan sendiri.");
        if ((category & PenyesuaianTuksCategory.PemindahanAset) > 0 && category != PenyesuaianTuksCategory.PemindahanAset)
            throw new BadRequestException("Pemindahan aset harus berjalan sendiri.");
        if ((category & PenyesuaianTuksCategory.TersusMenjadiTuks) > 0 && category != PenyesuaianTuksCategory.TersusMenjadiTuks)
            throw new BadRequestException("Tersus menjadi TUKS harus berjalan sendiri.");
        if ((category & PenyesuaianTuksCategory.Penyesuaian) > 0 && category != PenyesuaianTuksCategory.Penyesuaian)
            throw new BadRequestException("Kategori Penyesuaian TUKS harus berjalan sendiri.");

        var beritaAcara = await dbContext.Set<BeritaAcaraPenyesuaianTuks>()
            .Include(e => e.Tuks)
            .Include(e => e.Documents)
            .Where(e => e.Id == model.Id)
            .FirstAsync();

        if (beritaAcara.LastStatus == BeritaAcaraPenyesuaianTuksStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (beritaAcara.LastStatus == BeritaAcaraPenyesuaianTuksStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        var beritaAcaraId = await UpdateAsync(beritaAcara, model);
        return beritaAcaraId;
    }

    public override async Task<long> DeleteAsync(long id)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPenyesuaianTuks>()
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
                if (beritaAcara.FkTuksId.HasValue)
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
    public async Task<List<BeritaAcaraPenyesuaianTuks>> GetAllFeasibleForPermitAsync()
    {
        var query = (IQueryable<BeritaAcaraPenyesuaianTuks>)dbContext.Set<BeritaAcaraPenyesuaianTuks>();
        query = ApplyListQuery(query);
        query = query.Where(e => e.Tuks.InvalidatedDate == null && e.Tuks.Status == TuksStatus.Final);
        query = query.Where(e => e.PenyesuaianTukses.Count == 0 || e.PenyesuaianTukses.All(pt => pt.LastStatus == PenyesuaianTuksStatus.Rejected));
        query = ApplyRoleFilter(query);
        return await query.ToListAsync();
    }

    [HttpGet("{id}/note")]
    public async Task<IList<BeritaAcaraPenyesuaianTuksNote>> GetAllNotesAsync(long id)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPenyesuaianTuksRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var nib = userResolverService.GetNib();
        return await layananService.GetAllNotesAsync(id, nib == null ? null : true);
    }

    [HttpPost("{id}/note")]
    public async Task<BeritaAcaraPenyesuaianTuksNote> CreateNoteAsync(long id, [FromBody] BeritaAcaraPenyesuaianTuksNote model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPenyesuaianTuksInternalRequirement());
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
    public async Task<List<BeritaAcaraPenyesuaianTuksChecklist>> GetAllChecklistsAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageBeritaAcaraPenyesuaianTuksRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        return await layananChecklistService.GetAllChecklistsAsync(id);
    }

    [HttpPost("{id}/checklist")]
    public async Task<IActionResult> UpdateChecklistsAsync(long id, [FromBody] List<BeritaAcaraPenyesuaianTuksChecklist> checklists)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageBeritaAcaraPenyesuaianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await layananChecklistService.UpdateChecklistsAsync(id, checklists);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpGet("{id}/preview")]
    public async Task<FileStreamResult> PreviewAsync(long id)
    {
        var beritaAcaraQuery = (IQueryable<BeritaAcaraPenyesuaianTuks>)dbContext.Set<BeritaAcaraPenyesuaianTuks>();
        beritaAcaraQuery = ApplyReportQuery(beritaAcaraQuery);
        beritaAcaraQuery = beritaAcaraQuery.AsNoTracking();
        var beritaAcara = await beritaAcaraQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPenyesuaianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var request = mapper.Map<PenyesuaianTuksGenerateBeritaAcaraRequestDto>(beritaAcara);
        var documentStream = await documentService.GeneratePenyesuaianTuksBeritaAcaraAsync(request, 11);
        return new FileStreamResult(documentStream, "application/pdf");
    }

    [HttpGet("{id}/transaction/last")]
    public async Task<BeritaAcaraPenyesuaianTuksTransaction> GetLastTransactionAsync(long id)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPenyesuaianTuksRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var statuses = GetQueryStrings<int>("st");
        var transaction = await dbContext.Set<BeritaAcaraPenyesuaianTuksTransaction>()
            .Where(e => e.FkEntityId == id && statuses.Contains((int)e.Status))
            .OrderByDescending(e => e.Id)
            .AsNoTracking()
            .FirstOrDefaultAsync();

        return transaction;
    }

    [HttpGet("task/port-authority/assign-audit-date")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<PaginatedResult<BeritaAcaraPenyesuaianTuks>> GetAllAssignAuditDateTasksAsync()
    {
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdministrator = userResolverService.IsAdministrator();
        if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
            Queries["portAuthorityCode"] = satuanKerjaCode;
        Queries["taskDefinitionId"] = BeritaAcaraPenyesuaianTuksTask.AssignAuditDate;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/port-authority/verification")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<PaginatedResult<BeritaAcaraPenyesuaianTuks>> GetAllPortAuthorityVerificationTasksAsync()
    {
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdministrator = userResolverService.IsAdministrator();
        if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
            Queries["portAuthorityCode"] = satuanKerjaCode;
        Queries["taskDefinitionId"] = BeritaAcaraPenyesuaianTuksTask.PortAuthorityVerification;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/navigation-district/verification")]
    [Authorize(Policy = SehatiRole.NavigationDistrictHead)]
    public async Task<PaginatedResult<BeritaAcaraPenyesuaianTuks>> GetAllNavigationDistrictVerificationTasksAsync()
    {
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdministrator = userResolverService.IsAdministrator();
        if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
            Queries["navigationDistrictCode"] = satuanKerjaCode;
        Queries["taskDefinitionId"] = BeritaAcaraPenyesuaianTuksTask.NavigationDistrictVerification;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/port-authority/approval")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<PaginatedResult<BeritaAcaraPenyesuaianTuks>> GetAllPortAuthorityApprovalTasksAsync()
    {
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdministrator = userResolverService.IsAdministrator();
        if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
            Queries["portAuthorityCode"] = satuanKerjaCode;
        Queries["taskDefinitionId"] = BeritaAcaraPenyesuaianTuksTask.PortAuthorityApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("{id}/submit")]
    public async Task<long> SubmitAsync(long id)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPenyesuaianTuks>()
            .Include(e => e.Owner)
            .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
            .Include(e => e.Tuks).ThenInclude(e => e.NavigationDistrict)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (beritaAcara.ProcessInstanceKey != null)
            throw new BadRequestException("Permohonan ini sudah diajukan.");
        if (beritaAcara.LastStatus == BeritaAcaraPenyesuaianTuksStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        IProcessInstanceResponse response = null;

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            beritaAcara.Number = string.IsNullOrWhiteSpace(beritaAcara.Number)
                ? await layananService.GetNumberAsync(LayananType.BaPenyesuaianTuks, beritaAcara.Tuks.PortAuthority.Code, false)
                : beritaAcara.Number;

            var variables = new Dictionary<string, object>
            {
                { "id", id },
                { "type", LayananType.BaPenyesuaianTuks },
                { "number", beritaAcara.Number },
                { "nib", beritaAcara.FkCompanyId },
                { "port_authority_code", beritaAcara.Tuks.PortAuthority.Code },
                { "navigation_district_code", beritaAcara.Tuks.NavigationDistrict.Code }
            };

            response = await layananService.StartWorkflowInstance(SehatiBpmn.BeritaAcaraPenyesuaianTuks, JsonConvert.SerializeObject(variables));

            beritaAcara.PermitNumber = null;
            beritaAcara.SubmissionDate = DateTime.UtcNow;
            beritaAcara.ProcessInstanceKey = response.ProcessInstanceKey;
            beritaAcara.ProcessInstanceVersion = response.Version;
            beritaAcara.LastStatus = BeritaAcaraPenyesuaianTuksStatus.Submitted;

            var trans = layananService.GetTransactionModel(beritaAcara, BeritaAcaraPenyesuaianTuksStatus.Submitted);

            dbContext.Add(trans);
            dbContext.Update(beritaAcara);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            await mediator.Publish(new LayananSubmittedEvent { Number = beritaAcara.Number, LayananType = layananType, Company = beritaAcara.Owner });
            await mediator.Publish(new TuksTaskAssignedEvent { Number = beritaAcara.Number, LayananType = layananType, NextStatusNumber = (int)BeritaAcaraPenyesuaianTuksStatus.AuditDateAssigned, SatuanKerjaCode = beritaAcara.Tuks.PortAuthority.Code });
            await mediator.Publish(new LayananTaskEvent { Number = beritaAcara.Number, ApplicantId = beritaAcara.FkOwnerId, LayananType = layananType, Status = ((int)BeritaAcaraPenyesuaianTuksStatus.Submitted).ToString(), SatuanKerjaCodes = [beritaAcara.Tuks.PortAuthority.Code, beritaAcara.Tuks.NavigationDistrict.Code] });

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
        var beritaAcara = await dbContext.Set<BeritaAcaraPenyesuaianTuks>()
            .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPenyesuaianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (beritaAcara.LastStatus == BeritaAcaraPenyesuaianTuksStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (beritaAcara.LastStatus == BeritaAcaraPenyesuaianTuksStatus.Rejected)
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
        var beritaAcara = await dbContext.Set<BeritaAcaraPenyesuaianTuks>()
            .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
            .Include(e => e.Tuks).ThenInclude(e => e.NavigationDistrict)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPenyesuaianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && beritaAcara.AuditDate == null)
            throw new BadRequestException("Harap isi tanggal audit.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = BeritaAcaraPenyesuaianTuksStatus.AuditDateAssigned;
            await layananService.ApprovalSimpleAsync(beritaAcara, model, defaultStatus, null, ReviseAsync, RejectAsync);
            await transaction.CommitAsync();

            await mediator.Publish(new TuksTaskAssignedEvent { Number = beritaAcara.Number, LayananType = layananType, NextStatusNumber = (int)BeritaAcaraPenyesuaianTuksStatus.VerifiedByPortAuthority, SatuanKerjaCode = beritaAcara.Tuks.PortAuthority.Code });
            await mediator.Publish(new TuksTaskAssignedEvent { Number = beritaAcara.Number, LayananType = layananType, NextStatusNumber = (int)BeritaAcaraPenyesuaianTuksStatus.VerifiedByNavigationDistrict, SatuanKerjaCode = beritaAcara.Tuks.NavigationDistrict.Code });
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
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPenyesuaianTuksInternalRequirement());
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
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPenyesuaianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await UpdateAuditorAsync(id, model, false);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/port-authority/conclusion")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> UpdateConclusionPortAuthorityAsync(long id, [FromBody] BeritaAcaraPenyesuaianTuksUpdateConclusionDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPenyesuaianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var allowedDocumentTypes = new List<BeritaAcaraPenyesuaianTuksDocumentType> {
            BeritaAcaraPenyesuaianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan
        };

        if (!model.Documents.All(e => allowedDocumentTypes.Contains(e.Type)))
            throw new BadRequestException("Jenis dokumen tidak valid.");

        await UpdateConclusionAsync(id, model, true);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/navigation-district/conclusion")]
    [Authorize(Policy = SehatiRole.NavigationDistrictHead)]
    public async Task<IActionResult> UpdateConclusionNavigationDistrictAsync(long id, [FromBody] BeritaAcaraPenyesuaianTuksUpdateConclusionDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPenyesuaianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var allowedDocumentTypes = new List<BeritaAcaraPenyesuaianTuksDocumentType> {
            BeritaAcaraPenyesuaianTuksDocumentType.DokumenLampiranDisnav
        };

        if (!model.Documents.All(e => allowedDocumentTypes.Contains(e.Type)))
            throw new BadRequestException("Jenis dokumen tidak valid.");

        await UpdateConclusionAsync(id, model, false);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/port-authority/tuks")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> UpdateTuksPortAuthorityAsync(long id, [FromBody] Tuks model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPenyesuaianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await UpdateTuksAsync(id, model, true);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/navigation-district/tuks")]
    [Authorize(Policy = SehatiRole.NavigationDistrictHead)]
    public async Task<IActionResult> UpdateTuksNavigationDistrictAsync(long id, [FromBody] Tuks model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPenyesuaianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await UpdateTuksAsync(id, model, false);
        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/port-authority/approve-verification")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> ApproveVerificationPortAuthorityAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPenyesuaianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var status = await ApproveVerificationAsync(id, model, true);

        if (beritaAcara.LastStatus == BeritaAcaraPenyesuaianTuksStatus.VerifiedByNavigationDistrict)
            await mediator.Publish(new TuksTaskAssignedEvent { Number = beritaAcara.Number, LayananType = layananType, NextStatusNumber = (int)BeritaAcaraPenyesuaianTuksStatus.Finished, SatuanKerjaCode = beritaAcara.Tuks.PortAuthority.Code });
        await mediator.Publish(new LayananTaskEvent { Number = beritaAcara.Number, Status = ((int)status).ToString() });

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/navigation-district/approve-verification")]
    [Authorize(Policy = SehatiRole.NavigationDistrictHead)]
    public async Task<IActionResult> ApproveVerificationNavigationDistrictAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPenyesuaianTuksInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var status = await ApproveVerificationAsync(id, model, false);

        if (beritaAcara.LastStatus == BeritaAcaraPenyesuaianTuksStatus.VerifiedByPortAuthority)
            await mediator.Publish(new TuksTaskAssignedEvent { Number = beritaAcara.Number, LayananType = layananType, NextStatusNumber = (int)BeritaAcaraPenyesuaianTuksStatus.Finished, SatuanKerjaCode = beritaAcara.Tuks.PortAuthority.Code });
        await mediator.Publish(new LayananTaskEvent { Number = beritaAcara.Number, Status = ((int)status).ToString() });

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("{id}/approve")]
    public async Task<IActionResult> ApproveAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var nik = userResolverService.GetNik();
        if (string.IsNullOrWhiteSpace(nik))
            throw new BadRequestException("Pengguna harus memiliki nik untuk menandatangani dokumen.");

        var beritaAcaraQuery = (IQueryable<BeritaAcaraPenyesuaianTuks>)dbContext.Set<BeritaAcaraPenyesuaianTuks>();
        beritaAcaraQuery = ApplyReportQuery(beritaAcaraQuery);
        var beritaAcara = await beritaAcaraQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageBeritaAcaraPenyesuaianTuksInternalRequirement());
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
            var defaultStatus = BeritaAcaraPenyesuaianTuksStatus.Finished;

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
                beritaAcara.PermitNumber = await layananService.GetNumberAsync(LayananType.BaPenyesuaianTuks, beritaAcara.Tuks.PortAuthority.Code, true);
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
        catch (EsignException<BeritaAcaraPenyesuaianTuksEsignLog> ex)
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

    private async Task<long> CreateAsync(BeritaAcaraPenyesuaianTuks model, bool isRevision = false)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var category = model.Category;
            var hasSourceTuksFlag = GetHasSourceTuksFlag();
            var hasSourceTuks = (category & hasSourceTuksFlag) > 0;

            Tuks tuks = model.Tuks;

            if (hasSourceTuks)
            {
                var sourceTuksQuery = (IQueryable<Tuks>)dbContext.Set<Tuks>();
                sourceTuksQuery = tuksController.ApplyCompleteQuery(sourceTuksQuery);
                var sourceTuks = await sourceTuksQuery.AsNoTracking().FirstAsync(e => e.Id == model.FkSourceTuksId);

                tuks = sourceTuks;             

                if ((category & PenyesuaianTuksCategory.Penyesuaian) > 0
                    || (category & PenyesuaianTuksCategory.MemilikiLegalitasSebelumBerlakunyaPm12) > 0)
                {
                    model.Tuks.SbnpFacilities = sourceTuks.SbnpFacilities;
                    model.Tuks.NearestPublicInterestTuksCompany = sourceTuks.NearestPublicInterestTuksCompany;
                    model.Tuks.NearestPublicInterestTuksDistance = sourceTuks.NearestPublicInterestTuksDistance;
                    model.Tuks.NearestSimilarCommodityTuksCompany = sourceTuks.NearestSimilarCommodityTuksCompany;
                    model.Tuks.NearestSimilarCommodityTuksDistance = sourceTuks.NearestSimilarCommodityTuksDistance;
                    tuks = model.Tuks;
                }

                if ((category & PenyesuaianTuksCategory.PenambahanBidangUsaha) > 0)
                {
                    tuks.TuksKblis = model.Tuks.TuksKblis;
                }

                if ((category & PenyesuaianTuksCategory.PenyusutanFasilitas) > 0)
                {
                    tuks.PoolSize = model.Tuks.PoolSize;
                    tuks.PoolDepth = model.Tuks.PoolDepth;
                    tuks.ChannelLength = model.Tuks.ChannelLength;
                    tuks.ChannelWidth = model.Tuks.ChannelWidth;
                    tuks.ChannelDepth = model.Tuks.ChannelDepth;
                    tuks.BreakWaterSize = model.Tuks.BreakWaterSize;
                    tuks.BreakWaterConstruction = model.Tuks.BreakWaterConstruction;
                    tuks.OtherTechnicalData = model.Tuks.OtherTechnicalData;
                    tuks.DistanceToPort = model.Tuks.DistanceToPort;
                    tuks.WestBorder = model.Tuks.WestBorder;
                    tuks.EastBorder = model.Tuks.EastBorder;
                    tuks.NorthBorder = model.Tuks.NorthBorder;
                    tuks.NorthBorder = model.Tuks.NorthBorder;

                    tuks.TuksDocks = model.Tuks.TuksDocks;
                    tuks.BreakWaterCoordinates = model.Tuks.BreakWaterCoordinates;
                }

                if ((category & PenyesuaianTuksCategory.PerubahanPengawasUpt) > 0)
                {
                    tuks.FkPortAuthorityId = model.Tuks.FkPortAuthorityId;
                    tuks.FkNavigationDistrictId = model.Tuks.FkNavigationDistrictId;
                }

                if ((category & PenyesuaianTuksCategory.PemindahanAset) > 0)
                {
                    tuks.FkCompanyId = model.FkCompanyId;
                    tuks.FkOwnerId = model.FkOwnerId;
                }

                tuks.LayananType = LayananType.BaPenyesuaianTuks;
                tuks.Status = TuksStatus.OnProgress;
                tuks.Documents = model.Tuks.Documents;

                var tuksId = await tuksController.CreateAsync(tuks, false, true, true);
                model.FkTuksId = tuksId;
            }
            else
            {
                tuks.LayananType = LayananType.BaPenyesuaianTuks;
                tuks.Status = TuksStatus.OnProgress;
                tuks.Documents = model.Tuks.Documents;

                var tuksId = await tuksController.CreateAsync(tuks, true, true, false);
                model.FkTuksId = tuksId;
                model.FkSourceTuksId = null;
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
            model.SourceTersus = null;

            if ((category & PenyesuaianTuksCategory.PerubahanNama) > 0)
            {
                 var companyNameOld = dbContext.Set<Company>()
                    .Where(e => e.Id == model.FkCompanyId)
                    .Select(e => e.Name)
                    .AsNoTracking()
                    .First();

                model.CompanyNameOld = companyNameOld;
                
                var inquiryNibResponse = await externalOssService.InquiryNibAsync(model.FkCompanyId);
                if (inquiryNibResponse.Code != 200)
                    throw new BadRequestException(inquiryNibResponse.Message);
                var nibData = inquiryNibResponse.Data;
                model.CompanyNameNew = nibData.Name;
            }

            foreach (var document in model.Documents)
            {
                document.Id = 0;
                document.Date = DateHelper.GetUtcToday(document.Date);
                document.ExpiredDate = DateHelper.GetUtcToday(document.ExpiredDate);
                document.Entity = null;
                document.FkEntityId = 0;
                document.Upload = null;
            }

            model.NavigationDistrictConclusions = [];
            model.PortAuthorityConclusions = [];
            model.Transactions = [];
            model.Auditors = [];
            model.Notes = [];
            model.EsignLogs = [];
            model.PenyesuaianTukses = [];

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

    private async Task<long> UpdateAsync(BeritaAcaraPenyesuaianTuks beritaAcara, BeritaAcaraPenyesuaianTuks model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            beritaAcara.AuditPlanDate = DateHelper.GetUtcToday(model.AuditPlanDate);
            beritaAcara.CompanyRepresentatives = model.CompanyRepresentatives;
            beritaAcara.Category = model.Category;

            var category = model.Category;
            var hasSourceTuksFlag = GetHasSourceTuksFlag();
            var hasSourceTuks = (category & hasSourceTuksFlag) > 0;

            Tuks tuks = model.Tuks;

            if (hasSourceTuks)
            {
                if (beritaAcara.FkTuksId.HasValue)
                    await tuksController.RemoveAsync(beritaAcara.FkTuksId.Value);

                var sourceTuksQuery = (IQueryable<Tuks>)dbContext.Set<Tuks>();
                sourceTuksQuery = tuksController.ApplyCompleteQuery(sourceTuksQuery);
                var sourceTuks = await sourceTuksQuery.AsNoTracking().FirstAsync(e => e.Id == model.FkSourceTuksId);

                tuks = sourceTuks;

                if ((category & PenyesuaianTuksCategory.Penyesuaian) > 0
                   || (category & PenyesuaianTuksCategory.MemilikiLegalitasSebelumBerlakunyaPm12) > 0)
                {
                    model.Tuks.SbnpFacilities = beritaAcara.Tuks.SbnpFacilities;
                    model.Tuks.NearestPublicInterestTuksCompany = beritaAcara.Tuks.NearestPublicInterestTuksCompany;
                    model.Tuks.NearestPublicInterestTuksDistance = beritaAcara.Tuks.NearestPublicInterestTuksDistance;
                    model.Tuks.NearestSimilarCommodityTuksCompany = beritaAcara.Tuks.NearestSimilarCommodityTuksCompany;
                    model.Tuks.NearestSimilarCommodityTuksDistance = beritaAcara.Tuks.NearestSimilarCommodityTuksDistance;
                    tuks = model.Tuks;
                }

                if ((category & PenyesuaianTuksCategory.PenambahanBidangUsaha) > 0)
                {
                    tuks.TuksKblis = model.Tuks.TuksKblis;
                }

                if ((category & PenyesuaianTuksCategory.PenyusutanFasilitas) > 0 || (category & PenyesuaianTuksCategory.Penyesuaian) > 0)
                {
                    tuks.PoolSize = model.Tuks.PoolSize;
                    tuks.PoolDepth = model.Tuks.PoolDepth;
                    tuks.ChannelLength = model.Tuks.ChannelLength;
                    tuks.ChannelWidth = model.Tuks.ChannelWidth;
                    tuks.ChannelDepth = model.Tuks.ChannelDepth;
                    tuks.BreakWaterSize = model.Tuks.BreakWaterSize;
                    tuks.BreakWaterConstruction = model.Tuks.BreakWaterConstruction;
                    tuks.OtherTechnicalData = model.Tuks.OtherTechnicalData;
                    tuks.DistanceToPort = model.Tuks.DistanceToPort;
                    tuks.WestBorder = model.Tuks.WestBorder;
                    tuks.EastBorder = model.Tuks.EastBorder;
                    tuks.NorthBorder = model.Tuks.NorthBorder;
                    tuks.NorthBorder = model.Tuks.NorthBorder;

                    tuks.TuksDocks = model.Tuks.TuksDocks;
                    tuks.BreakWaterCoordinates = model.Tuks.BreakWaterCoordinates;
                }

                if ((category & PenyesuaianTuksCategory.PerubahanPengawasUpt) > 0)
                {
                    tuks.FkPortAuthorityId = model.Tuks.FkPortAuthorityId;
                    tuks.FkNavigationDistrictId = model.Tuks.FkNavigationDistrictId;
                }

                if ((category & PenyesuaianTuksCategory.PemindahanAset) > 0)
                {
                    tuks.FkCompanyId = model.FkCompanyId;
                    tuks.FkOwnerId = model.FkOwnerId;
                }

                tuks.Key = sourceTuks.Key;
                tuks.LayananType = LayananType.BaPenyesuaianTuks;
                tuks.Status = TuksStatus.OnProgress;
                tuks.Documents = model.Tuks.Documents;

                var tuksId = await tuksController.CreateAsync(tuks, false, true, true);
                beritaAcara.FkTuksId = tuksId;
            }
            else
            {
                tuks.Key = beritaAcara.Tuks.Key;
                tuks.LayananType = beritaAcara.Tuks.LayananType;
                tuks.Status = beritaAcara.Tuks.Status;
                tuks.Documents = model.Tuks.Documents;

                var tuksId = await tuksController.UpdateAsync(tuks, true, false);
                beritaAcara.FkTuksId = tuksId;
                beritaAcara.FkSourceTuksId = null;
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

        var beritaAcara = await dbContext.Set<BeritaAcaraPenyesuaianTuks>()
            .Include(e => e.Auditors)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var documentType = isPortAuthority
            ? BeritaAcaraPenyesuaianTuksDocumentType.SuratTugasPenyelenggaraPelabuhan
            : BeritaAcaraPenyesuaianTuksDocumentType.SuratTugasDisnav;

        var document = beritaAcara.Documents.FirstOrDefault(e => e.Type == documentType);
        if (document == null)
        {
            document = new BeritaAcaraPenyesuaianTuksDocument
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
            new BeritaAcaraPenyesuaianTuksAuditor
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

    private async Task UpdateConclusionAsync(long id, BeritaAcaraPenyesuaianTuksUpdateConclusionDto model, bool isPortAuthority)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPenyesuaianTuks>()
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
            beritaAcara.Justifications = model.Justifications;
        }
        else
            beritaAcara.NavigationDistrictConclusions = model.Conclusions;

        dbContext.Update(beritaAcara);
        await dbContext.SaveChangesAsync();
    }

    private async Task UpdateTuksAsync(long id, Tuks model, bool isPortAuthority)
    {
        var beritaAcara = await dbContext.Set<BeritaAcaraPenyesuaianTuks>()
            .Include(e => e.Tuks)
            .Where(e => e.Id == id)
            .FirstAsync();

        Tuks toBeUpdatedTuks;

        if (isPortAuthority)
        {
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
        else
        {
            beritaAcara.Tuks.SbnpFacilities = model.SbnpFacilities;
            beritaAcara.Tuks.PoolSize = model.PoolSize;
            beritaAcara.Tuks.PoolDepth = model.PoolDepth;
            beritaAcara.Tuks.ChannelLength = model.ChannelLength;
            beritaAcara.Tuks.ChannelWidth = model.ChannelWidth;
            beritaAcara.Tuks.ChannelDepth = model.ChannelDepth;
            beritaAcara.Tuks.OtherTechnicalData = model.OtherTechnicalData;
            beritaAcara.Tuks.DistanceFromProject = model.DistanceFromProject;

            dbContext.Update(beritaAcara);
            await dbContext.SaveChangesAsync();
        }
    }

    private async Task<BeritaAcaraPenyesuaianTuksStatus> ApproveVerificationAsync(long id, ApproveTaskDto model, bool isPortAuthority)
    {
        var hasSuratTugasPredicate = PredicateBuilder.New<BeritaAcaraPenyesuaianTuksDocument>(false);
        var hasLampiranPredicate = PredicateBuilder.New<BeritaAcaraPenyesuaianTuksDocument>(false);
        if (isPortAuthority)
        {
            hasSuratTugasPredicate = hasSuratTugasPredicate.Or(d => d.Type == BeritaAcaraPenyesuaianTuksDocumentType.SuratTugasPenyelenggaraPelabuhan);
            hasLampiranPredicate = hasLampiranPredicate.Or(d => d.Type == BeritaAcaraPenyesuaianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan);
        }
        else
        {
            hasSuratTugasPredicate = hasSuratTugasPredicate.Or(d => d.Type == BeritaAcaraPenyesuaianTuksDocumentType.SuratTugasDisnav);
            hasLampiranPredicate = hasLampiranPredicate.Or(d => d.Type == BeritaAcaraPenyesuaianTuksDocumentType.DokumenLampiranDisnav);
        }

        var beritaAcara = await dbContext.Set<BeritaAcaraPenyesuaianTuks>()
            .Include(e => e.Tuks)
            .Include(e => e.Auditors.Where(a => a.IsPortAuthority == isPortAuthority))
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var hasSuratTugas = beritaAcara.Documents.Where(hasSuratTugasPredicate).Any();
        var hasLampiran = beritaAcara.Documents.Where(hasLampiranPredicate).Any();

        // CHECK AUDITOR, SURAT TUGAS, DAN APPROVAL STATUS
        if (model.Status == ApprovalStatus.Approve)
        {
            if (beritaAcara.Auditors.Count == 0)
                throw new BadRequestException("Harap lengkapi auditor.");
            if (!hasSuratTugas)
                throw new BadRequestException("Harap lengkapi dokumen surat tugas.");
            if (!hasLampiran)
                throw new BadRequestException("Harap lengkapi dokumen lampiran.");
            if (model.Status != ApprovalStatus.Approve && !isPortAuthority)
                throw new BadRequestException("Hanya penyelenggara pelabuhan yang bisa menolak atau mengembalikan permohonan.");
            if (beritaAcara.Tuks.SbnpFacilities.Count < 1 && !isPortAuthority)
                throw new BadRequestException("Harap lengkapi fasilitas SBNP.");
        }

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = isPortAuthority
                ? BeritaAcaraPenyesuaianTuksStatus.VerifiedByPortAuthority
                : BeritaAcaraPenyesuaianTuksStatus.VerifiedByNavigationDistrict;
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

    private async Task<(BeritaAcaraPenyesuaianTuksDocument, BeritaAcaraPenyesuaianTuksEsignLog)> GenerateDocumentAsync(BeritaAcaraPenyesuaianTuks beritaAcara, Employee signer, string passphrase)
    {
        var request = mapper.Map<PenyesuaianTuksGenerateBeritaAcaraRequestDto>(beritaAcara);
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

        var documentStream = await documentService.GeneratePenyesuaianTuksBeritaAcaraAsync(request, 11);
        var fileName = "berita-acara-penyesuaian-tuks-" + beritaAcara.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";

        List<Stream> toBeMergedDocumentStreams = [documentStream];

        var portAuthorityAttachment = await dbContext.Set<BeritaAcaraPenyesuaianTuksDocument>()
            .Include(e => e.Upload)
            .Where(e => e.FkEntityId == beritaAcara.Id)
            .Where(e => e.Type == BeritaAcaraPenyesuaianTuksDocumentType.DokumenLampiranPenyelenggaraPelabuhan)
            .FirstOrDefaultAsync();

        if (portAuthorityAttachment != null)
        {
            var portAuthorityAttachmentFilePath = Path.Combine(uploadPath, portAuthorityAttachment.Upload.Url);
            var portAuthorityAttachmentStream = await storageService.ReadAsync(portAuthorityAttachmentFilePath);
            toBeMergedDocumentStreams.Add(portAuthorityAttachmentStream);
        }

        var navigationDistrictAttachment = await dbContext.Set<BeritaAcaraPenyesuaianTuksDocument>()
            .Include(e => e.Upload)
            .Where(e => e.FkEntityId == beritaAcara.Id)
            .Where(e => e.Type == BeritaAcaraPenyesuaianTuksDocumentType.DokumenLampiranDisnav)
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
        var esignLog = new BeritaAcaraPenyesuaianTuksEsignLog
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
            throw new EsignException<BeritaAcaraPenyesuaianTuksEsignLog>(esignLog);

        // SAVE BASE64 FILE
        var content = Convert.FromBase64String(signResponse.Base64File);
        using (var ms = new MemoryStream(content))
        {
            var upload = await uploadController.UploadFileAsync(ms, fileName, ms.Length, UploadType.Document);
            var document = new BeritaAcaraPenyesuaianTuksDocument
            {
                Type = BeritaAcaraPenyesuaianTuksDocumentType.SuratIjin,
                FkEntityId = beritaAcara.Id,
                FkUploadId = upload.Id,
            };

            return (document, esignLog);
        }
    }

    private async Task RejectAsync(BeritaAcaraPenyesuaianTuks model)
    {
        await tuksController.RejectAsync(model.FkTuksId.Value);

        var company = await dbContext.Set<Company>()
            .Where(e => e.Id == model.FkOwnerId)
            .Select(e => new Company { Email = e.Email, PhoneNumber = e.PhoneNumber })
            .AsNoTracking()
            .FirstAsync();

        await mediator.Publish(new LayananRejectedEvent { Number = model.Number, LayananType = layananType, Company = company });
    }

    private async Task ReviseAsync(BeritaAcaraPenyesuaianTuks model)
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

    private async Task<PaginatedResult<BeritaAcaraPenyesuaianTuks>> GetAllByTaskAsync()
    {
        Queries["state"] = TaskState.Created;
        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        var processInstanceKeys = tasks.Select(e => long.Parse(e.ProcessInstanceKey)).ToList();

        var query = (IQueryable<BeritaAcaraPenyesuaianTuks>)dbContext.Set<BeritaAcaraPenyesuaianTuks>();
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

        return new PaginatedResult<BeritaAcaraPenyesuaianTuks> { Entities = entities, Count = tasks.Count };
    }

    private async Task<BeritaAcaraPenyesuaianTuks> GetForValidationByIdAsync(long id)
    {
        return await dbContext.Set<BeritaAcaraPenyesuaianTuks>()
            .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
            .Include(e => e.Tuks).ThenInclude(e => e.NavigationDistrict)
            .Where(e => e.Id == id)
            .Select(e => new BeritaAcaraPenyesuaianTuks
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

    protected override Task<IQueryable<BeritaAcaraPenyesuaianTuks>> ApplyQueryAsync(IQueryable<BeritaAcaraPenyesuaianTuks> query)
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
            query = query.Where(e => e.LastStatus == (BeritaAcaraPenyesuaianTuksStatus)Enum.Parse(typeof(BeritaAcaraPenyesuaianTuksStatus), lastStatus));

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

    protected IQueryable<BeritaAcaraPenyesuaianTuks> ApplyRoleFilter(IQueryable<BeritaAcaraPenyesuaianTuks> query)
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
            query = query.Where(e => e.Tuks.PortAuthority.Code == satuanKerjaCode);
        else if (isNavigationDistrictHead)
            query = query.Where(e => e.Tuks.NavigationDistrict.Code == satuanKerjaCode);

        return query;
    }

    protected IQueryable<BeritaAcaraPenyesuaianTuks> ApplyCompleteQuery(IQueryable<BeritaAcaraPenyesuaianTuks> query)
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
            .Include(e => e.Tuks).ThenInclude(e => e.BreakWaterCoordinates)
            .Include(e => e.Tuks).ThenInclude(e => e.Penyesuaian)
            .Include(e => e.Tuks).ThenInclude(e => e.Pengembangan)
            .Include(e => e.Tuks).ThenInclude(e => e.Pengoperasian)
            .Include(e => e.Tuks).ThenInclude(e => e.PerpanjanganPengoperasian)
            .Include(e => e.Tuks).ThenInclude(e => e.Penyesuaian)
            .Include(e => e.SourceTersus).ThenInclude(e => e.Region);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Auditors).ThenInclude(e => e.Employee);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<BeritaAcaraPenyesuaianTuks> ApplyViewQuery(IQueryable<BeritaAcaraPenyesuaianTuks> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Auditors).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<BeritaAcaraPenyesuaianTuks> ApplyListQuery(IQueryable<BeritaAcaraPenyesuaianTuks> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Tuks).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<BeritaAcaraPenyesuaianTuks> ApplyTaskListQuery(IQueryable<BeritaAcaraPenyesuaianTuks> query)
    {
        query = query
            .Include(e => e.Tuks)
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Auditors.OrderByDescending(a => a.IsPortAuthority)).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<BeritaAcaraPenyesuaianTuks> ApplyReportQuery(IQueryable<BeritaAcaraPenyesuaianTuks> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Checklists)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.SourceTuks).ThenInclude(e => e.Company)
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
            .Include(e => e.Auditors).ThenInclude(e => e.Employee)
            .Include(e => e.SourceTersus).ThenInclude(e => e.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
            .Include(e => e.SourceTersus).ThenInclude(e => e.Terminal)
            .Include(e => e.SourceTersus).ThenInclude(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
            .Include(e => e.SourceTersus).ThenInclude(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
            .Include(e => e.SourceTersus).ThenInclude(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Type);

        query = query.AsSplitQuery();

        return query;
    }

    private PenyesuaianTuksCategory GetFullTuksFlag()
    {
        var fullTuksFlag = PenyesuaianTuksCategory.MemilikiLegalitasSebelumBerlakunyaPm12
               | PenyesuaianTuksCategory.GarisPantaiMenjadiTuks
               | PenyesuaianTuksCategory.TersusMenjadiTuks;

        return fullTuksFlag;
    }

    private PenyesuaianTuksCategory GetHasSourceTuksFlag()
    {
        var hasSourceTuksFlag = PenyesuaianTuksCategory.PenambahanBidangUsaha
            | PenyesuaianTuksCategory.PenyusutanFasilitas
            | PenyesuaianTuksCategory.PerubahanPengawasUpt
            | PenyesuaianTuksCategory.PerubahanNama
            | PenyesuaianTuksCategory.MemilikiLegalitasSebelumBerlakunyaPm12
            | PenyesuaianTuksCategory.PemindahanAset
            | PenyesuaianTuksCategory.Penyesuaian;

        return hasSourceTuksFlag;
    }
}
