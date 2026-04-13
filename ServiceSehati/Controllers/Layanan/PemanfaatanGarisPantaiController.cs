using AutoMapper;
using LinqKit;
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
using Model.Layanan.PemanfaatanGarisPantai;
using Model.Layanan.PemanfaatanGarisPantai.Dto;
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

// # garis pantai (controller)
[Produces("application/json")]
[Route("api/v1/garis-pantai/pemanfaatan")]
[Authorize(Policy = "Bearer")]
public class PemanfaatanGarisPantaiController : CrudControllerAsync<PemanfaatanGarisPantai, long>
{
    private const string publicUploadPath = "Assets/GarisPantai/Public";
    private const string privateUploadPath = "Assets/GarisPantai/Private";

    private readonly ILogger<PemanfaatanGarisPantaiController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly IConfiguration configuration;
    private readonly UserResolverService userResolverService;
    private readonly IDocumentService documentService;
    private readonly IMapper mapper;
    private readonly IMediator mediator;
    private readonly IJobService jobService;
    private readonly IStorageService storageService;

    private readonly SehatiUploadController uploadController;

    private readonly LayananType layananType = LayananType.PemanfaatanGarisPantai;
    private readonly ILayananService<PemanfaatanGarisPantai, PemanfaatanGarisPantaiStatus, PemanfaatanGarisPantaiTransaction, PemanfaatanGarisPantaiNote> layananService;
    private readonly ILayananEvaluatorService<PemanfaatanGarisPantai, PemanfaatanGarisPantaiEvaluator, PemanfaatanGarisPantaiChecklist> layananEvaluatorService;
    public PemanfaatanGarisPantaiController(SehatiDbContext dbContext,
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
            PemanfaatanGarisPantai,
            PemanfaatanGarisPantaiStatus,
            PemanfaatanGarisPantaiTransaction,
            PemanfaatanGarisPantaiNote
            >(layananType);
        layananEvaluatorService = layananEvaluatorServiceFactory.Create<PemanfaatanGarisPantai, PemanfaatanGarisPantaiEvaluator, PemanfaatanGarisPantaiChecklist>(layananType);
    }

    [Authorize(Policy = SehatiPrivilege.ReadPemanfaatanGarisPantai)]
    public override Task<IList<PemanfaatanGarisPantai>> GetAllAsync()
    {
        return base.GetAllAsync();
    }

    [Authorize(Policy = SehatiPrivilege.ReadPemanfaatanGarisPantai)]
    public override Task<PemanfaatanGarisPantai> GetAsync(long id)
    {
        return base.GetAsync(id);
    }

    [Authorize(Policy = SehatiPrivilege.ReadPemanfaatanGarisPantai)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    public override async Task<long> PostAsync([FromBody] PemanfaatanGarisPantai model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var permitId = await CreateAsync(model);
        return permitId;
    }

    private async Task<long> CreateAsync(PemanfaatanGarisPantai model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var permit = new PemanfaatanGarisPantai();
            permit.Category = model.Category;
            permit.FkCompanyId = model.FkCompanyId;
            permit.FkOwnerId = model.FkOwnerId;
            permit.CompanyRepresentatives = model.CompanyRepresentatives;
            permit.BusinessType = model.BusinessType;
            permit.FkProjectRegionId = model.FkProjectRegionId;
            permit.ProjectAddress = model.ProjectAddress;
            permit.FkPortId = model.FkPortId;
            permit.FkPortAuthority = model.FkPortAuthority;
            permit.PersonInCharge = model.PersonInCharge;
            permit.LastStatus = null; // save as draft

            foreach (var document in model.Documents)
            {
                document.Id = 0;
                document.Date = DateHelper.GetUtcToday(document.Date);
                document.ExpiredDate = DateHelper.GetUtcToday(document.ExpiredDate);
                document.Entity = null;
                document.FkEntityId = permit.Id;
                document.Upload = null;
            }
            permit.Documents.AddRange(model.Documents);

            foreach (var dataDock in model.Docks)
            {
                dataDock.Id = 0;
                dataDock.PemanfaatanGarisPantai = null;
                dataDock.FkEntityId = 0;
                dataDock.FkDockId = 0;

                var dock = dataDock.Dock;
                dock.Id = 0;
                dock.Type = null;

                foreach (var dockCoordinate in dataDock.Dock.DockCoordinates)
                {
                    dockCoordinate.Id = 0;
                    dockCoordinate.Dock = null;
                    dockCoordinate.FkDockId = 0;
                }

                foreach (var dockInfo in dataDock.Dock.Infos)
                {
                    dockInfo.Id = 0;
                    dockInfo.Dock = null;
                    dockInfo.FkDockId = 0;
                }
            }
            permit.Docks.AddRange(model.Docks);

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

    public override async Task<long> PutAsync([FromBody] PemanfaatanGarisPantai model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var permit = await dbContext.Set<PemanfaatanGarisPantai>()
            .Include(e => e.Docks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
            .Include(e => e.Documents)
            .Where(e => e.Id == model.Id)
            .FirstAsync();

        if (permit.LastStatus == PemanfaatanGarisPantaiStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == PemanfaatanGarisPantaiStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");
        if (permit.LastStatus != null && permit.LastStatus != PemanfaatanGarisPantaiStatus.Revised)
            throw new BadRequestException("Permohonan ini sudah diajukan.");

        var permitId = await UpdateAsync(permit, model);
        return permitId;
    }

    private async Task<long> UpdateAsync(PemanfaatanGarisPantai permit, PemanfaatanGarisPantai model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            permit.Category = model.Category;
            permit.FkCompanyId = model.FkCompanyId;
            permit.FkOwnerId = model.FkOwnerId;
            permit.CompanyRepresentatives = model.CompanyRepresentatives;
            permit.BusinessType = model.BusinessType;
            permit.FkProjectRegionId = model.FkProjectRegionId;
            permit.ProjectAddress = model.ProjectAddress;
            permit.FkPortId = model.FkPortId;
            permit.FkPortAuthority = model.FkPortAuthority;
            permit.PersonInCharge = model.PersonInCharge;
            permit.UpdatedAt = DateTime.UtcNow;

            // REMOVE DOCUMENTS AND ADD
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

            permit.Documents.AddRange(model.Documents);

            // CLEANUP DOCKS AND ADD
            foreach (var dataDock in permit.Docks)
            {
                dbContext.RemoveRange(dataDock.Dock.DockCoordinates);
                dbContext.RemoveRange(dataDock.Dock.Infos);
                dbContext.Remove(dataDock.Dock);
            }
            foreach (var dataDock in model.Docks)
            {
                dataDock.Id = 0;
                dataDock.PemanfaatanGarisPantai = null;
                dataDock.FkEntityId = permit.Id;
                dataDock.FkDockId = 0;

                var dock = dataDock.Dock;
                dock.Id = 0;
                dock.Type = null;

                foreach (var dockCoordinate in dataDock.Dock.DockCoordinates)
                {
                    dockCoordinate.Id = 0;
                    dockCoordinate.Dock = null;
                    dockCoordinate.FkDockId = 0;
                }

                foreach (var dockInfo in dataDock.Dock.Infos)
                {
                    dockInfo.Id = 0;
                    dockInfo.Dock = null;
                    dockInfo.FkDockId = 0;
                }
            }

            permit.Docks.AddRange(model.Docks);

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

    public override async Task<long> DeleteAsync(long id)
    {
        var permit = await dbContext.Set<PemanfaatanGarisPantai>()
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
    public async Task<IList<PemanfaatanGarisPantaiNote>> GetAllNotesAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePemanfaatanGarisPantaiRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var nib = userResolverService.GetNib();
        return await layananService.GetAllNotesAsync(id, nib == null ? null : true);
    }

    [HttpPost("{id}/note")]
    public async Task<PemanfaatanGarisPantaiNote> CreateNoteAsync(long id, [FromBody] PemanfaatanGarisPantaiNote model)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePemanfaatanGarisPantaiInternalRequirement());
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
        var permitQuery = (IQueryable<PemanfaatanGarisPantai>)dbContext.Set<PemanfaatanGarisPantai>();
        permitQuery = ApplyReportQuery(permitQuery);
        var permit = await permitQuery.FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePemanfaatanGarisPantaiInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var request = mapper.Map<PemanfaatanGarisPantaiGeneratePermitRequestDto>(permit);
        var documentStream = await documentService.GeneratePemanfaatanGarisPantaiPermitAsync(request, 11);
        return new FileStreamResult(documentStream, "application/pdf");
    }

    [HttpGet("{id}/transaction/last")]
    public async Task<PemanfaatanGarisPantaiTransaction> GetLastTransactionAsync(long id)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManagePemanfaatanGarisPantaiRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var statuses = GetQueryStrings<int>("st");
        var transaction = await dbContext.Set<PemanfaatanGarisPantaiTransaction>()
            .Where(e => e.FkEntityId == id && statuses.Contains((int)e.Status))
            .OrderByDescending(e => e.Id)
            .AsNoTracking()
            .FirstOrDefaultAsync();

        return transaction;
    }

    [HttpPost("{id}/assign-evaluator")]
    [Authorize(Policy = SehatiRole.PemanfaatanGarisPantaiCoordinator)]
    public async Task<IActionResult> AssignEvaluatorAsync(long id, [FromBody] AssignEvaluatorDto model)
    {
        if (model.EmployeeUserIds.Count == 0)
            throw new BadRequestException("Harap lengkapi evaluator.");

        await layananEvaluatorService.AssignEvaluatorAsync(id, model);
        var processInstanceKey = await dbContext.Set<PemanfaatanGarisPantai>().Where(e => e.Id == id).Select(e => e.ProcessInstanceKey).FirstAsync();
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
    [Authorize(Policy = SehatiPrivilege.ReadPemanfaatanGarisPantai)]
    public async Task<FileStreamResult> DownloadAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }

    [HttpGet("download/private/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    [NotGenerated]
    [Authorize(Policy = SehatiPrivilege.ReadPemanfaatanGarisPantaiInternal)]
    public async Task<FileStreamResult> DownloadPrivateAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        uploadController.uploadPath = privateUploadPath;
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }

    // # submit
    [HttpGet("{id}/submit")]
    public async Task<long> SubmitAsync(long id)
    {
        var permit = await dbContext.Set<PemanfaatanGarisPantai>()
            .Include(e => e.Owner)
            .Include(e => e.PortAuthority)
            .Where(e => e.Id == id)
            .FirstOrDefaultAsync();

        if (permit == null)
            throw new NotFoundException("Data tidak ditemukan");

        if (permit.PortAuthority == null)
            throw new BadRequestException("Port Authority tidak ditemukan.");

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (permit.ProcessInstanceKey != null)
            throw new BadRequestException("Permohonan ini sudah diajukan.");
        if (permit.LastStatus == PemanfaatanGarisPantaiStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        IProcessInstanceResponse response = null;

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            string kodeSatker = SehatiCommon.DirektoratKepelabuhananSatkerCode;
            bool isPermit = false;

            permit.Number = string.IsNullOrWhiteSpace(permit.Number)
               ? await layananService.GetNumberAsync(LayananType.PemanfaatanGarisPantai, kodeSatker, isPermit)
               : permit.Number;

            var variables = new Dictionary<string, object>
            {
                { "id", id },
                { "type", LayananType.PemanfaatanGarisPantai },
                { "number", permit.Number },
                { "nib", permit.FkCompanyId },
                { "port_authority_code", permit.PortAuthority.Code },
            };

            response = await layananService.StartWorkflowInstance(SehatiBpmn.PemanfaatanGarisPantai, JsonConvert.SerializeObject(variables));

            permit.PermitNumber = null;
            permit.SubmissionDate = DateTime.UtcNow;
            permit.ProcessInstanceKey = response.ProcessInstanceKey;
            permit.ProcessInstanceVersion = response.Version;
            permit.LastStatus = PemanfaatanGarisPantaiStatus.Submitted;

            // ASSIGN EVALUATOR
            var evaluator = await dbContext.Set<PemanfaatanGarisPantaiEvaluator>()
                .Include(e => e.Evaluator).ThenInclude(e => e.Employee)
                .Where(e => e.FkEntityId == id)
                .FirstOrDefaultAsync();
            
            if (evaluator == null)
            {
                var evaluatorUser = await layananEvaluatorService.GetLeastTaskedEvaluatorAsync(SehatiRole.PemanfaatanGarisPantaiEvaluator, 14);
                if (evaluatorUser == null)
                    throw new BadRequestException("Tidak ada evaluator aktif.");
                evaluator = new PemanfaatanGarisPantaiEvaluator { FkEntityId = permit.Id, FkEvaluatorId = evaluatorUser.Id };
                await layananService.UpdateVariablesAsync(permit.ProcessInstanceKey.Value, JsonConvert.SerializeObject(new { evaluator_user_ids = new List<string> { evaluatorUser.Id } }));
                dbContext.Add(evaluator);
            }

            var trans = layananService.GetTransactionModel(permit, PemanfaatanGarisPantaiStatus.Submitted);

            dbContext.Add(trans);
            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            await mediator.Publish(new LayananSubmittedEvent { Number = permit.Number, LayananType = layananType, Company = permit.Owner });
            await mediator.Publish(new GarisPantaiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PemanfaatanGarisPantaiStatus.VerifiedByPortAuthority, SatuanKerjaCode = permit.PortAuthority.Code });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, ApplicantId = permit.FkOwnerId, LayananType = layananType, Status = ((int)PemanfaatanGarisPantaiStatus.Submitted).ToString(), SatuanKerjaCodes = [permit.PortAuthority.Code] });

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
    [Authorize(Policy = SehatiPrivilege.ReadPemanfaatanGarisPantai)]
    public async Task<List<PemanfaatanGarisPantaiChecklist>> GetAllChecklistsAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePemanfaatanGarisPantaiRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        return await layananEvaluatorService.GetAllChecklistsAsync(id);
    }

    [HttpPost("{id}/checklist")]
    [Authorize(Policy = SehatiPrivilege.ReadPemanfaatanGarisPantai)]
    public async Task<IActionResult> UpdateChecklistsAsync(long id, [FromBody] List<PemanfaatanGarisPantaiChecklist> checklists)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePemanfaatanGarisPantaiInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        await layananEvaluatorService.UpdateChecklistsAsync(id, layananType, checklists);
        return Ok(new RequestResult() { Message = "Success" });
    }    

    [HttpGet("task/port-authority/verification")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<PaginatedResult<PemanfaatanGarisPantai>> GetAllPortAuthorityVerificationTasksAsync()
    {
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdministrator = userResolverService.IsAdministrator();
        if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
            Queries["portAuthorityCode"] = satuanKerjaCode;

        Queries["taskDefinitionId"] = PemanfaatanGarisPantaiTask.PortAuthorityVerification;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/evaluator/approval")]
    [Authorize(Policy = SehatiRole.PemanfaatanGarisPantaiEvaluator)]
    public async Task<PaginatedResult<PemanfaatanGarisPantai>> GetAllEvaluatorApprovalTasksAsync()
    {
        var isAdmin = userResolverService.IsAdministrator();
        var userId = userResolverService.GetNameIdentifier();
        List<string> evaluatorUserIds = isAdmin ? null : [userId];

        Queries["taskDefinitionId"] = PemanfaatanGarisPantaiTask.EvaluatorApproval;
        var result = await GetAllByTaskAsync(evaluatorUserIds);
        return result;
    }

    [HttpGet("task/coordinator/approval")]
    [Authorize(Policy = SehatiRole.PemanfaatanGarisPantaiCoordinator)]
    public async Task<PaginatedResult<PemanfaatanGarisPantai>> GetAllCoordinatorApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PemanfaatanGarisPantaiTask.CoordinatorApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kasubdit/approval")]
    [Authorize(Policy = SehatiRole.PemanfaatanGarisPantaiKasubdit)]
    public async Task<PaginatedResult<PemanfaatanGarisPantai>> GetAllKasubditApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PemanfaatanGarisPantaiTask.KasubditApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/direktur/approval")]
    [Authorize(Policy = SehatiRole.PemanfaatanGarisPantaiDirektur)]
    public async Task<PaginatedResult<PemanfaatanGarisPantai>> GetAllDirekturApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PemanfaatanGarisPantaiTask.DirekturApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/kabag-hukum/approval")]
    [Authorize(Policy = SehatiRole.KabagHukumHubla)]
    public async Task<PaginatedResult<PemanfaatanGarisPantai>> GetAllKabagHukumApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PemanfaatanGarisPantaiTask.KabagHukumApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/dirjen/approval")]
    [Authorize(Policy = SehatiRole.DirjenHubla)]
    public async Task<PaginatedResult<PemanfaatanGarisPantai>> GetAllDirjenApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = PemanfaatanGarisPantaiTask.DirjenApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpPost("{id}/port-authority/approve-verification")]
    [Authorize(Policy = SehatiRole.PortAuthorityHead)]
    public async Task<IActionResult> ApproveVerificationPortAuthorityAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePemanfaatanGarisPantaiInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        var status = await ApproveVerificationAsync(id, model);

        var evaluatorEmployees = await dbContext.Set<PemanfaatanGarisPantaiEvaluator>()
            .Include(e => e.Evaluator).ThenInclude(e => e.Employee)
            .Where(e => e.FkEntityId == id)
            .Select(e => e.Evaluator.Employee)
            .AsNoTracking()
            .ToListAsync();

        await mediator.Publish(new GarisPantaiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PemanfaatanGarisPantaiStatus.ApprovedByEvaluator });
        await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int)status).ToString() });

        return Ok(new RequestResult() { Message = "Success" });
    }

    private async Task<PemanfaatanGarisPantaiStatus> ApproveVerificationAsync(long id, ApproveTaskDto model)
    {
        var permit = await dbContext.Set<PemanfaatanGarisPantai>()
            .Include(e => e.PortAuthority)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var predicate = PredicateBuilder.New<PemanfaatanGarisPantaiDocument>(false);
        predicate = predicate
            .Or(d => d.Type == PemanfaatanGarisPantaiDocumentType.SuratPermohonanPenyelenggaraPelabuhan)
            .Or(d => d.Type == PemanfaatanGarisPantaiDocumentType.DataAdministrasiBadanUsaha)
            .Or(d => d.Type == PemanfaatanGarisPantaiDocumentType.AktaPendirianPerusahaan)
            .Or(d => d.Type == PemanfaatanGarisPantaiDocumentType.IzinUsahaPokok)
            .Or(d => d.Type == PemanfaatanGarisPantaiDocumentType.GambarTataLetakFasilitas)
            .Or(d => d.Type == PemanfaatanGarisPantaiDocumentType.DokumenLingkunganHidup)
            .Or(d => d.Type == PemanfaatanGarisPantaiDocumentType.RekomendasiKeselamatanPelayaran);

        if (permit.Category == PemanfaatanGarisPantaiCategories.Tpk)
        {
            predicate = predicate.Or(d => d.Type == PemanfaatanGarisPantaiDocumentType.PenetapanTPK);
        }
        else
        {
            predicate = predicate.Or(d => d.Type == PemanfaatanGarisPantaiDocumentType.DokumenProyekMemanfaatkanGarisPantai)
                .Or(d => d.Type == PemanfaatanGarisPantaiDocumentType.IzinPersetujuanBangunanGedung);
        }

        var documentCounts = permit.Documents.Where(predicate).Count();

        // CHECK AUDITOR, SURAT TUGAS
        if (model.Status == ApprovalStatus.Approve && documentCounts == 0)
            throw new BadRequestException("Harap lengkapi dokumen surat tugas.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PemanfaatanGarisPantaiStatus.VerifiedByPortAuthority;
            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, ReviseAsync, RejectAsync);            
            await transaction.CommitAsync();
            return permit.LastStatus.Value;
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve evaluator
    [HttpPost("{id}/evaluator/approve")]
    [Authorize(Policy = SehatiRole.PemanfaatanGarisPantaiEvaluator)]
    public async Task<IActionResult> ApproveEvaluatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<PemanfaatanGarisPantai>()
            .Include(e => e.PortAuthority)
            .Include(e => e.Checklists)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePemanfaatanGarisPantaiInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PemanfaatanGarisPantaiStatus.ApprovedByEvaluator;
            var returnStatus = PemanfaatanGarisPantaiStatus.ReturnedByEvaluator;

            var isRevision = await dbContext.Set<PemanfaatanGarisPantaiTransaction>()
               .Where(e => e.Status == PemanfaatanGarisPantaiStatus.ReturnedByDirjen || e.Status == PemanfaatanGarisPantaiStatus.ReturnedByKabagHukum)
               .Where(e => e.FkEntityId == id)
               .AnyAsync();

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "is_approved_evaluator", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) },
                new VariableInputDto { Name = "is_revision", Value = JsonConvert.SerializeObject(isRevision) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, ReviseAsync, RejectAsync, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new GarisPantaiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PemanfaatanGarisPantaiStatus.ApprovedByCoordinator, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve koordinator
    [HttpPost("{id}/coordinator/approve")]
    [Authorize(Policy = SehatiRole.PemanfaatanGarisPantaiCoordinator)]
    public async Task<IActionResult> ApproveCoordinatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<PemanfaatanGarisPantai>()
            .Include(e => e.PortAuthority)
            .Include(e => e.Checklists)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePemanfaatanGarisPantaiInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PemanfaatanGarisPantaiStatus.ApprovedByCoordinator;
            var returnStatus = PemanfaatanGarisPantaiStatus.ReturnedByCoordinator;

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "is_approved_coordinator", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new GarisPantaiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PemanfaatanGarisPantaiStatus.ApprovedByKasubdit, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve koordinator
    [HttpPost("{id}/kasubdit/approve")]
    [Authorize(Policy = SehatiRole.PemanfaatanGarisPantaiKasubdit)]
    public async Task<IActionResult> ApproveKasubditAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<PemanfaatanGarisPantai>()
            .Include(e => e.PortAuthority)
            .Include(e => e.Checklists)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePemanfaatanGarisPantaiInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PemanfaatanGarisPantaiStatus.ApprovedByKasubdit;
            var returnStatus = PemanfaatanGarisPantaiStatus.ReturnedByKasubdit;

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "is_approved_kasubdit", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new GarisPantaiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PemanfaatanGarisPantaiStatus.ApprovedByDirektur, ApprovalStatus = model.Status });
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
    [Authorize(Policy = SehatiRole.PemanfaatanGarisPantaiDirektur)]
    public async Task<IActionResult> ApproveDirekturAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<PemanfaatanGarisPantai>()
            .Include(e => e.PortAuthority)
            .Include(e => e.Checklists)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePemanfaatanGarisPantaiInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PemanfaatanGarisPantaiStatus.ApprovedByDirektur;
            var returnStatus = PemanfaatanGarisPantaiStatus.ReturnedByDirektur;

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "is_approved_direktur", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new GarisPantaiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PemanfaatanGarisPantaiStatus.ApprovedByKabagHukum, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve kabag hukum
    [HttpPost("{id}/kabag-hukum/approve")]
    [Authorize(Policy = SehatiRole.KabagHukumHubla)]
    public async Task<IActionResult> ApproveKabagHukumAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat menolak atau mengembalikan ke pemohon.");

        var permit = await dbContext.Set<PemanfaatanGarisPantai>()
            .Include(e => e.PortAuthority)
            .Include(e => e.Checklists)
            .Include(e => e.Documents)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManagePemanfaatanGarisPantaiInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = PemanfaatanGarisPantaiStatus.ApprovedByKabagHukum;
            var returnStatus = PemanfaatanGarisPantaiStatus.ReturnedByKabagHukum;

            List<VariableInputDto> variables = [
                new VariableInputDto { Name = "is_approved_kabag_hukum", Value = JsonConvert.SerializeObject(model.Status == ApprovalStatus.Approve) }
            ];

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, returnStatus, null, null, variables);
            await transaction.CommitAsync();

            await mediator.Publish(new GarisPantaiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PemanfaatanGarisPantaiStatus.ApprovedByDirjen, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve dirjen
    [HttpPost("{id}/approve")]
    [Authorize(Policy = SehatiRole.DirjenHubla)]
    public async Task<IActionResult> ApproveAsync(long id, [FromBody] ApproveTaskDto model)
    {
        if (model.Status == ApprovalStatus.Revise)
            throw new BadRequestException("Hanya evaluator yang dapat mengembalikan ke pemohon.");

        var permitQuery = (IQueryable<PemanfaatanGarisPantai>)dbContext.Set<PemanfaatanGarisPantai>();
        permitQuery = ApplyReportQuery(permitQuery);
        permitQuery = permitQuery.Include(e => e.Checklists);
        permitQuery = permitQuery.Where(e => e.Id == id);

        var permit = await permitQuery.FirstAsync();

        if (model.Status == ApprovalStatus.Approve && (permit.Checklists.Count == 0 || !permit.Checklists.All(e => e.IsValid == true)))
            throw new BadRequestException("Ada checklist yang belum valid.");

        var signer = await dbContext.Set<Employee>().FirstAsync(e => e.Nik == userResolverService.GetNik());

        if (model.Status == ApprovalStatus.Approve && string.IsNullOrWhiteSpace(permit.PermitNumber))
        {
            string kodeSatker = SehatiCommon.DirektoratKepelabuhananSatkerCode;
            permit.PermitDate = DateHelper.GetUtcToday(DateTime.Now);
            string permitNumber = await layananService.GetNumberAsync(LayananType.PemanfaatanGarisPantai, kodeSatker, true);
            permit.PermitNumber = permitNumber;

            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
        }

        var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var processInstanceKey = permit.ProcessInstanceKey.Value;
            var processInstanceVersion = permit.ProcessInstanceVersion.Value;
            var defaultStatus = PemanfaatanGarisPantaiStatus.Finished;
            var returnStatus = PemanfaatanGarisPantaiStatus.ReturnedByDirjen;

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

                var approvedByDirjenTrans = layananService.GetTransactionModel(permit, PemanfaatanGarisPantaiStatus.ApprovedByDirjen);
                dbContext.Add(approvedByDirjenTrans);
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

            if (model.Status == ApprovalStatus.Approve)
                await mediator.Publish(new LayananApprovedEvent { Number = permit.Number, LayananType = LayananType.PemanfaatanGarisPantai, Company = permit.Owner });
            await mediator.Publish(new GarisPantaiTaskAssignedEvent { Id = permit.Id, Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)PemanfaatanGarisPantaiStatus.Finished, ApprovalStatus = model.Status });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (EsignException<PemanfaatanGarisPantaiEsignLog> ex)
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

    // # generate
    private async Task<(PemanfaatanGarisPantaiDocument, PemanfaatanGarisPantaiEsignLog)> GenerateDocumentAsync(PemanfaatanGarisPantai permit, Employee signer, string passphrase)
    {
        var request = mapper.Map<PemanfaatanGarisPantaiGeneratePermitRequestDto>(permit);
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

        using (var documentStream = await documentService.GeneratePemanfaatanGarisPantaiPermitAsync(request, 11))
        {
            var fileName = "izin-pemanfaatan-garis-pantai-" + permit.Id + "-" + Guid.NewGuid().ToString("N") + ".pdf";
            var signResponse = await documentService.SignAsync(documentStream, new SignDocumentRequestDto
            {
                Path = fileName,
                Nik = signer.Nik,
                Passphrase = passphrase
            });

            var esignLog = new PemanfaatanGarisPantaiEsignLog
            {
                LogDate = DateTime.UtcNow,
                Signer = signer.Nik,
                Succeed = string.IsNullOrEmpty(signResponse.Error),
                Message = string.IsNullOrEmpty(signResponse.Error) ? signResponse.Message : signResponse.Error,
                FkEntityId = permit.Id
            };

            if (!string.IsNullOrWhiteSpace(signResponse.Error))
                throw new EsignException<PemanfaatanGarisPantaiEsignLog>(esignLog);

            var content = Convert.FromBase64String(signResponse.Base64File);
            using (var ms = new MemoryStream(content))
            {
                var upload = await uploadController.UploadFileAsync(ms, fileName, ms.Length, UploadType.Document);
                var document = new PemanfaatanGarisPantaiDocument
                {
                    Type = PemanfaatanGarisPantaiDocumentType.SuratIjin,
                    FkEntityId = permit.Id,
                    FkUploadId = upload.Id,
                };

                return (document, esignLog);
            }
        }
    }

    private async Task ReviseAsync(PemanfaatanGarisPantai model)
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

    private async Task RejectAsync(PemanfaatanGarisPantai model)
    {
        var company = await dbContext.Set<Company>()
           .Where(e => e.Id == model.FkOwnerId)
           .Select(e => new Company { Email = e.Email, PhoneNumber = e.PhoneNumber })
           .AsNoTracking()
           .FirstAsync();

        await mediator.Publish(new LayananRejectedEvent { Number = model.Number, LayananType = layananType, Company = company });
    }

    private async Task<PaginatedResult<PemanfaatanGarisPantai>> GetAllByTaskAsync(List<string> evaluatorUserIds = null)
    {
        Queries["state"] = TaskState.Created;
        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        var processInstanceKeys = tasks.Select(e => long.Parse(e.ProcessInstanceKey)).ToList();

        var query = (IQueryable<PemanfaatanGarisPantai>)dbContext.Set<PemanfaatanGarisPantai>();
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

        return new PaginatedResult<PemanfaatanGarisPantai> { Entities = entities, Count = tasks.Count };
    }

    private async Task<PemanfaatanGarisPantai> GetForValidationByIdAsync(long id)
    {
        return await dbContext.Set<PemanfaatanGarisPantai>()
            .Include(e => e.Evaluators)
            .Include(e => e.PortAuthority)
            .Include(e => e.Checklists)
            .Where(e => e.Id == id)
            .Select(e => new PemanfaatanGarisPantai
            {
                Id = e.Id,
                Number = e.Number,
                LastStatus = e.LastStatus,
                FkOwnerId = e.FkOwnerId,
                FkPortAuthority = e.FkPortAuthority,
                PortAuthority = e.PortAuthority,
                Checklists = e.Checklists,
                Evaluators = e.Evaluators.Select(ev => new PemanfaatanGarisPantaiEvaluator
                {
                    FkEvaluatorId = ev.FkEvaluatorId,
                }).ToList()
            })
            .AsNoTracking()
            .FirstAsync();
    }

    protected override Task<IQueryable<PemanfaatanGarisPantai>> ApplyQueryAsync(IQueryable<PemanfaatanGarisPantai> query)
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
                || EF.Functions.ILike(e.ProjectRegion.Name, "%" + keywords + "%")
                || EF.Functions.ILike(e.ProjectAddress, "%" + keywords + "%")
                || EF.Functions.ILike(e.BusinessType, "%" + keywords + "%")
                || EF.Functions.ILike(e.Company.Name, "%" + keywords + "%"));

        query = ApplyRoleFilter(query);

        query = query.AsNoTracking();

        return base.ApplyQueryAsync(query);
    }

    protected IQueryable<PemanfaatanGarisPantai> ApplyRoleFilter(IQueryable<PemanfaatanGarisPantai> query)
    {
        var nib = userResolverService.GetNib();
        var userId = userResolverService.GetNameIdentifier();
        var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
        var isAdmin = userResolverService.IsAdministrator();
        var isEvaluator = userResolverService.IsTersusPembangunanEvaluator();
        var isPortAuthorityHead = userResolverService.IsPortAuthorityHead();

        if (!string.IsNullOrWhiteSpace(nib))
            query = query.Where(e => e.FkOwnerId == nib);
        else if (!isAdmin)
            query = query.Where(e => e.LastStatus != null);

        if (isPortAuthorityHead)
            query = query.Where(e => e.PortAuthority.Code == satuanKerjaCode);        
        if (isEvaluator)
            query = query.Where(e => e.Evaluators.Any(ev => ev.FkEvaluatorId == userId));

        return query;
    }

    protected IQueryable<PemanfaatanGarisPantai> ApplyCompleteQuery(IQueryable<PemanfaatanGarisPantai> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(x => x.ProjectRegion)
            .Include(x => x.Docks).Include(x => x.Docks).ThenInclude(x => x.Dock).ThenInclude(x => x.DockCoordinates)
            .Include(e => e.Docks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
            .Include(e => e.Docks).ThenInclude(e => e.Dock).ThenInclude(e => e.Type)
            .Include(x => x.Port)
            .Include(x => x.PortAuthority);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<PemanfaatanGarisPantai> ApplyViewQuery(IQueryable<PemanfaatanGarisPantai> query)
    {
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(x => x.Docks).Include(x => x.Docks).ThenInclude(x => x.Dock).ThenInclude(x => x.DockCoordinates)
            .Include(e => e.Docks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
            .Include(e => e.Docks).ThenInclude(e => e.Dock).ThenInclude(e => e.Type)
            .Include(x => x.PortAuthority)
            .Include(x => x.ProjectRegion);

        return query;
    }

    protected IQueryable<PemanfaatanGarisPantai> ApplyEditQuery(IQueryable<PemanfaatanGarisPantai> query)
    {
        query = query
            .Include(e => e.Documents)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        return query;
    }

    protected IQueryable<PemanfaatanGarisPantai> ApplyListQuery(IQueryable<PemanfaatanGarisPantai> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.ProjectRegion);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<PemanfaatanGarisPantai> ApplyTaskListQuery(IQueryable<PemanfaatanGarisPantai> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.ProjectRegion)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        var nib = userResolverService.GetNib();
        if (string.IsNullOrWhiteSpace(nib))
            query = query.Include(e => e.Evaluators).ThenInclude(e => e.Evaluator).ThenInclude(e => e.Employee);

        return query;
    }

    protected IQueryable<PemanfaatanGarisPantai> ApplyReportQuery(IQueryable<PemanfaatanGarisPantai> query)
    {
        query = query
            .Include(e => e.Evaluators)
            .Include(e => e.Docks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
            .Include(e => e.Docks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
            .Include(e => e.Docks).ThenInclude(e => e.Dock).ThenInclude(e => e.Type)
            .Include(e => e.Company)
            .Include(e => e.Owner)
            .Include(e => e.Documents)
            .Include(e => e.ProjectRegion).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.PortAuthority)
            .Include(e => e.Port);

        query = query.AsSplitQuery();

        return query;
    }

    [HttpGet("{id}/transactions")]
    [Authorize(Policy = SehatiPrivilege.ReadPemanfaatanGarisPantai)]
    public async Task<List<PemanfaatanGarisPantaiTransaction>> TransactionsAsync(long id)
    {
        var transactions = await dbContext.Set<PemanfaatanGarisPantaiTransaction>()
            .Where(e => e.FkEntityId == id)
            .OrderByDescending(e => e.CreatedAt)
            .ToListAsync();

        return transactions;
    }
}
