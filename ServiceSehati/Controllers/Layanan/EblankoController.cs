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
using Model.Layanan.EBLANKO;
using Model.Layanan.EBLANKO.Dto;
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
using System.Security.Claims;
using System.Threading.Tasks;
using Zeebe.Client.Api.Responses;

namespace ServiceSehati.Controllers;

[Produces("application/json")]
[Route("api/v1/eblanko")]
[Authorize(Policy = "Bearer")]
public class EblankoController : CrudControllerAsync<Eblanko, long>
{
    private const string publicUploadPath = "Assets/Eblanko/Public";

    private readonly ILogger<EblankoController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly IConfiguration configuration;
    private readonly UserResolverService userResolverService;
    private readonly IDocumentService documentService;
    private readonly IJobService jobService;
    private readonly IMapper mapper;
    private readonly IMediator mediator;
    private readonly IStorageService storageService;

    private readonly SehatiUploadController uploadController;

    private readonly LayananType layananType = LayananType.Eblanko;
    private readonly ILayananService<Eblanko, EblankoStatus, EblankoTransaction, EblankoNote> layananService;
    private readonly ILayananPaymentService<Eblanko, EblankoBilling> layananPaymentService;

    public EblankoController(
        SehatiDbContext dbContext,
        ILogger<EblankoController> logger,
        IAuthorizationService authorizationService,
        IConfiguration configuration,
        UserResolverService userResolverService,
        IDocumentService documentService,
        IJobService jobService,
        IMapper mapper,
        IMediator mediator,
        IStorageService storageService,
        SehatiUploadController uploadController,
        LayananServiceFactory layananServiceFactory,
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

        this.uploadController = uploadController;
        this.uploadController.uploadPath = publicUploadPath;

        layananService = layananServiceFactory.Create<
            Eblanko,
            EblankoStatus,
            EblankoTransaction,
            EblankoNote
            >(layananType);

        layananPaymentService = layananPaymentServiceFactory.Create<Eblanko, EblankoBilling>(layananType);
    }

    [Authorize(Policy = SehatiPrivilege.ReadEblanko)]
    public override Task<IList<Eblanko>> GetAllAsync()
    {
        return base.GetAllAsync();
    }

    [Authorize(Policy = SehatiPrivilege.ReadEblanko)]
    public override Task<Eblanko> GetAsync(long id)
    {
        return base.GetAsync(id);
    }

    [Authorize(Policy = SehatiPrivilege.ReadEblanko)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    public override async Task<long> PostAsync([FromBody] Eblanko model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        string validationErrorMessage = ValidateModel(model);
        if (!string.IsNullOrEmpty(validationErrorMessage))
            throw new BadRequestException(validationErrorMessage);

        var permitId = await CreateAsync(model);
        return permitId;
    }

    public override async Task<long> PutAsync([FromBody] Eblanko model)
    {
        var query = dbContext.Set<Eblanko>().Where(e => e.Id == model.Id);
        query = GetObjectRelationsByCategory(model.Category, query);
        query = query.Include(e => e.SatuanKerja).Include(e => e.Documents);
        var permit = await query.FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        bool isCompany = userResolverService.GetRoles().Contains(SehatiRole.Company);

        if (permit.LastStatus == EblankoStatus.Finished)
            throw new BadRequestException("Permohonan ini sudah selesai.");
        if (permit.LastStatus == EblankoStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");
        if (permit.LastStatus != null && permit.LastStatus != EblankoStatus.Revised && isCompany)
            throw new BadRequestException("Permohonan ini sudah diajukan.");

        string validationErrorMessage = ValidateModel(model);
        if (!string.IsNullOrEmpty(validationErrorMessage))
            throw new BadRequestException(validationErrorMessage);

        var permitId = await UpdateAsync(permit, model);
        return permitId;
    }

    public override async Task<long> DeleteAsync(long id)
    {
        var permit = await dbContext.Set<Eblanko>()
            .Include(e => e.Documents)
            .FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (permit.LastStatus != null)
            throw new BadRequestException("Hanya dapat menghapus yang berstatus draft.");

        using (var transaction = await dbContext.Database.BeginTransactionAsync())
        {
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
    }

    private async Task<long> CreateAsync(Eblanko model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            bool isCompany = userResolverService.GetRoles().Contains(SehatiRole.Company);
            bool isAdmin = userResolverService.GetRoles().Contains(SehatiRole.Administrator);

            string currentUserSatkerId = userResolverService.GetSatuanKerjaId();
            string satkerId = model.FkSatuanKerjaId;
            if (!string.IsNullOrWhiteSpace(satkerId) && !isCompany && !isAdmin)
            {
                satkerId = currentUserSatkerId;
            }

            var permit = new Eblanko();
            permit.Category = model.Category;
            permit.SubmissionDate = model.SubmissionDate;

            if (model.CompanyType == EblankoCompanyType.User)
            {
                permit.FkCompanyId = model.FkCompanyId;
                permit.FkOwnerId = model.FkOwnerId;
            }
            else
            {
                // clear company
                permit.FkCompanyId = null;
                permit.FkOwnerId = null;
            }

            permit.FkSatuanKerjaId = satkerId;
            permit.LastStatus = null; // save as draft

            // company type
            permit.CompanyType = model.CompanyType;
            permit.BusinessSubject = model.BusinessSubject;
            permit.BusinessSubjectNpwp = model.BusinessSubjectNpwp;


            //Not company
            if (!isCompany)
            {
                permit.Note = model.Note;
            }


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

            // upsert satker code
            if (model.FkSatuanKerjaId != null && model.Payment != null)
            {
                // clear Tariff
                foreach (var paymentDetails in model.Payment.PaymentDetails)
                {
                    paymentDetails.Tariff = null;
                }

                // get satker code
                var satker = dbContext.Set<SatuanKerja>()
                    .Where(e => e.Id == model.FkSatuanKerjaId)
                    .FirstOrDefault();

                if (satker == null)
                    throw new NotFoundException("Satuan kerja tidak ditemukan.");

                model.Payment.SatkerCode = satker.Code;
                model.Payment.EchelonCode = "04";
                model.Payment.FirstDate = DateTime.UtcNow;
                permit.Payment = model.Payment;
            }

            this.ConstructEblankoVessel(permit, model);
            this.ConstructEblankoCargoService(permit, model);
            this.ConstructEblankoPort(permit, model);
            this.ConstructEblankoCargoServiceInfo(permit, model);
            this.ConstructEblankoVesselServiceInfo(permit, model);
            this.ConstructEblankoSbnpServiceInfo(permit, model);
            this.ConstructEblankoEquipmentServiceInfo(permit, model);
            this.ConstructEblankoPortOtherServiceInfo(permit, model);
            this.ConstructEblankoConcessionService(permit, model);
            this.ConstructEblankoConcessionServiceInfo(permit, model);
            this.ConstructEblankoVesselTrafficServiceInfo(permit, model);

            this.ConstructEblankoPupService(permit, model);
            this.ConstructEblankoPupServiceInfo(permit, model);

            this.ConstructEblankoBerthingContributionService(permit, model);
            this.ConstructEblankoBerthingContributionServiceInfo(permit, model);

            this.ConstructEblankoMasterCableService(permit, model);

            this.ConstructEblankoStevedoringService(permit, model);

            this.ConstructEblankoGlobalService(permit, model);
            this.ConstructEblankoGlobalServiceInfo(permit, model);

            this.ConstructEblankoWaterwayUsageServiceInfo(permit, model);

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

    private void ConstructEblankoVessel(Eblanko permit, Eblanko model)
    {
        if (permit.Vessel == null)
        {
            permit.Vessel = new EblankoVessel();
        }

        permit.Vessel = model.Vessel;
    }

    private void ConstructEblankoCargoService(Eblanko permit, Eblanko model)
    {
        if (permit.CargoService == null)
        {
            permit.CargoService = new EblankoCargoService();
        }

        permit.CargoService = model.CargoService;
    }

    private void ConstructEblankoGlobalService(Eblanko permit, Eblanko model)
    {
        if (permit.GlobalService == null)
        {
            permit.GlobalService = new EblankoGlobalService();
        }

        permit.GlobalService = model.GlobalService;
    }

    private void ConstructEblankoMasterCableService(Eblanko permit, Eblanko model)
    {
        if (permit.MasterCableService == null)
        {
            permit.MasterCableService = new EblankoMasterCableService();
        }

        permit.MasterCableService = model.MasterCableService;
    }

    private void ConstructEblankoPupService(Eblanko permit, Eblanko model)
    {
        if (permit.PupService == null)
        {
            permit.PupService = new EblankoPupService();
        }

        permit.PupService = model.PupService;
    }

    private void ConstructEblankoBerthingContributionService(Eblanko permit, Eblanko model)
    {
        if (permit.BerthingContributionService == null)
        {
            permit.BerthingContributionService = new EblankoBerthingContributionService();
        }

        permit.BerthingContributionService = model.BerthingContributionService;
    }

    private void ConstructEblankoPort(Eblanko permit, Eblanko model)
    {
        if (permit.Port == null)
        {
            permit.Port = new EblankoPort();
        }

        permit.Port = model.Port;
    }

    private void ConstructEblankoCargoServiceInfo(Eblanko permit, Eblanko model)
    {
        if (permit.CargoServiceInfos == null)
        {
            permit.CargoServiceInfos = new List<EblankoCargoServiceInfo>();
        }

        permit.CargoServiceInfos = model.CargoServiceInfos;
    }

    private void ConstructEblankoGlobalServiceInfo(Eblanko permit, Eblanko model)
    {
        if (permit.GlobalServiceInfos == null)
        {
            permit.GlobalServiceInfos = new List<EblankoGlobalServiceInfo>();
        }

        permit.GlobalServiceInfos = model.GlobalServiceInfos;
    }

    private void ConstructEblankoVesselServiceInfo(Eblanko permit, Eblanko model)
    {
        if (permit.VesselServiceInfos == null)
        {
            permit.VesselServiceInfos = new List<EblankoVesselServiceInfo>();
        }

        permit.VesselServiceInfos = model.VesselServiceInfos;
    }

    private void ConstructEblankoSbnpServiceInfo(Eblanko permit, Eblanko model)
    {
        if (permit.SbnpServiceInfos == null)
        {
            permit.SbnpServiceInfos = new List<EblankoSbnpServiceInfo>();
        }

        permit.SbnpServiceInfos = model.SbnpServiceInfos;
    }

    private void ConstructEblankoPupServiceInfo(Eblanko permit, Eblanko model)
    {
        if (permit.PupServiceInfos == null)
        {
            permit.PupServiceInfos = new List<EblankoPupServiceInfo>();
        }

        permit.PupServiceInfos = model.PupServiceInfos;
    }

    private void ConstructEblankoBerthingContributionServiceInfo(Eblanko permit, Eblanko model)
    {
        if (permit.BerthingContributionServiceInfos == null)
        {
            permit.BerthingContributionServiceInfos = new List<EblankoBerthingContributionServiceInfo>();
        }

        permit.BerthingContributionServiceInfos = model.BerthingContributionServiceInfos;
    }

    private void ConstructEblankoVesselTrafficServiceInfo(Eblanko permit, Eblanko model)
    {
        if (permit.VesselTrafficServiceInfos == null)
        {
            permit.VesselTrafficServiceInfos = new List<EblankoVesselTrafficServiceInfo>();
        }

        permit.VesselTrafficServiceInfos = model.VesselTrafficServiceInfos;
    }

    private void ConstructEblankoEquipmentServiceInfo(Eblanko permit, Eblanko model)
    {
        if (permit.EquipmentServiceInfos == null)
        {
            permit.EquipmentServiceInfos = new List<EblankoEquipmentServiceInfo>();
        }

        permit.EquipmentServiceInfos = model.EquipmentServiceInfos;
    }

    private void ConstructEblankoPortOtherServiceInfo(Eblanko permit, Eblanko model)
    {
        if (permit.PortOtherServiceInfos == null)
        {
            permit.PortOtherServiceInfos = new List<EblankoPortOtherServiceInfo>();
        }

        permit.PortOtherServiceInfos = model.PortOtherServiceInfos;
    }

    private void ConstructEblankoWaterwayUsageServiceInfo(Eblanko permit, Eblanko model)
    {
        if (permit.WaterwayUsageServiceInfos == null)
        {
            permit.WaterwayUsageServiceInfos = new List<EblankoWaterwayUsageServiceInfo>();
        }

        permit.WaterwayUsageServiceInfos = model.WaterwayUsageServiceInfos;
    }

    private void ConstructEblankoConcessionService(Eblanko permit, Eblanko model)
    {
        if (permit.ConcessionService == null)
        {
            permit.ConcessionService = new EblankoConcessionService();
        }

        permit.ConcessionService = model.ConcessionService;
    }

    private void ConstructEblankoConcessionServiceInfo(Eblanko permit, Eblanko model)
    {
        if (permit.ConcessionServiceInfos == null)
        {
            permit.ConcessionServiceInfos = new List<EblankoConcessionServiceInfo>();
        }

        permit.ConcessionServiceInfos = model.ConcessionServiceInfos;
    }

    private void ConstructEblankoStevedoringService(Eblanko permit, Eblanko model)
    {
        if (permit.StevedoringService == null)
        {
            permit.StevedoringService = new EblankoStevedoringService();
        }

        permit.StevedoringService = model.StevedoringService;
    }

    private async Task RemoveEquipmentServiceAndInfos(Eblanko permit)
    {
        await dbContext.Entry(permit)
            .Collection(p => p.EquipmentServiceInfos)
            .LoadAsync();

        foreach (var serviceInfo in permit.EquipmentServiceInfos.ToList())
        {
            dbContext.Entry(serviceInfo).State = EntityState.Deleted;
        }
        permit.EquipmentServiceInfos.Clear();
    }

    private async Task RemoveCargoServiceAndInfos(Eblanko permit)
    {
        await dbContext.Entry(permit)
            .Collection(p => p.CargoServiceInfos)
            .LoadAsync();
        await dbContext.Entry(permit)
            .Reference(p => p.CargoService)
            .LoadAsync();

        foreach (var serviceInfo in permit.CargoServiceInfos.ToList())
        {
            dbContext.Entry(serviceInfo).State = EntityState.Deleted;
        }
        permit.CargoServiceInfos.Clear();

        if (permit.CargoService != null)
        {
            dbContext.Entry(permit.CargoService).State = EntityState.Deleted;
            permit.CargoService = null;
        }
    }


    private async Task RemoveVesselServiceAndInfos(Eblanko permit)
    {
        await dbContext.Entry(permit)
            .Collection(p => p.VesselServiceInfos)
            .LoadAsync();

        foreach (var serviceInfo in permit.VesselServiceInfos.ToList())
        {
            dbContext.Entry(serviceInfo).State = EntityState.Deleted;
        }
        permit.VesselServiceInfos.Clear();
    }

    private async Task RemoveSbnpServiceAndInfos(Eblanko permit)
    {
        await dbContext.Entry(permit)
            .Collection(p => p.SbnpServiceInfos)
            .LoadAsync();

        foreach (var serviceInfo in permit.SbnpServiceInfos.ToList())
        {
            dbContext.Entry(serviceInfo).State = EntityState.Deleted;
        }
        permit.SbnpServiceInfos.Clear();
    }

    private async Task RemoveVesselTrafficServiceAndInfos(Eblanko permit)
    {
        await dbContext.Entry(permit)
            .Collection(p => p.VesselTrafficServiceInfos)
            .LoadAsync();

        foreach (var serviceInfo in permit.VesselTrafficServiceInfos.ToList())
        {
            dbContext.Entry(serviceInfo).State = EntityState.Deleted;
        }
        permit.VesselTrafficServiceInfos.Clear();
    }

    private async Task RemovePortOtherServiceAndInfos(Eblanko permit)
    {
        await dbContext.Entry(permit)
            .Collection(p => p.PortOtherServiceInfos)
            .LoadAsync();

        foreach (var serviceInfo in permit.PortOtherServiceInfos.ToList())
        {
            dbContext.Entry(serviceInfo).State = EntityState.Deleted;
        }
        permit.PortOtherServiceInfos.Clear();
    }

    private async Task RemoveWaterwayUsageServiceAndInfos(Eblanko permit)
    {
        await dbContext.Entry(permit)
            .Collection(p => p.WaterwayUsageServiceInfos)
            .LoadAsync();

        foreach (var serviceInfo in permit.WaterwayUsageServiceInfos.ToList())
        {
            dbContext.Entry(serviceInfo).State = EntityState.Deleted;
        }
        permit.WaterwayUsageServiceInfos.Clear();
    }

    private async Task RemoveConcessionServiceAndInfos(Eblanko permit)
    {
        await dbContext.Entry(permit)
            .Collection(p => p.ConcessionServiceInfos)
            .LoadAsync();
        await dbContext.Entry(permit)
            .Reference(p => p.ConcessionService)
            .LoadAsync();

        foreach (var serviceInfo in permit.ConcessionServiceInfos.ToList())
        {
            dbContext.Entry(serviceInfo).State = EntityState.Deleted;
        }
        permit.ConcessionServiceInfos.Clear();

        if (permit.ConcessionService != null)
        {
            dbContext.Entry(permit.ConcessionService).State = EntityState.Deleted;
            permit.ConcessionService = null;
        }
    }

    private async Task RemovePupServiceAndInfos(Eblanko permit)
    {
        await dbContext.Entry(permit)
            .Collection(p => p.PupServiceInfos)
            .LoadAsync();
        await dbContext.Entry(permit)
            .Reference(p => p.PupService)
            .LoadAsync();

        foreach (var serviceInfo in permit.PupServiceInfos.ToList())
        {
            dbContext.Entry(serviceInfo).State = EntityState.Deleted;
        }
        permit.PupServiceInfos.Clear();

        if (permit.PupService != null)
        {
            dbContext.Entry(permit.PupService).State = EntityState.Deleted;
            permit.PupService = null;
        }
    }

    private async Task RemoveBerthingContributionServiceAndInfos(Eblanko permit)
    {
        await dbContext.Entry(permit)
            .Collection(p => p.BerthingContributionServiceInfos)
            .LoadAsync();
        await dbContext.Entry(permit)
            .Reference(p => p.BerthingContributionService)
            .LoadAsync();

        foreach (var serviceInfo in permit.BerthingContributionServiceInfos.ToList())
        {
            dbContext.Entry(serviceInfo).State = EntityState.Deleted;
        }
        permit.BerthingContributionServiceInfos.Clear();

        if (permit.BerthingContributionService != null)
        {
            dbContext.Entry(permit.BerthingContributionService).State = EntityState.Deleted;
            permit.BerthingContributionService = null;
        }
    }

    private async Task RemoveGlobalServiceAndInfos(Eblanko permit)
    {
        await dbContext.Entry(permit)
            .Collection(p => p.GlobalServiceInfos)
            .LoadAsync();
        await dbContext.Entry(permit)
            .Reference(p => p.GlobalService)
            .LoadAsync();

        foreach (var serviceInfo in permit.GlobalServiceInfos.ToList())
        {
            dbContext.Entry(serviceInfo).State = EntityState.Deleted;
        }
        permit.GlobalServiceInfos.Clear();

        if (permit.GlobalService != null)
        {
            dbContext.Entry(permit.GlobalService).State = EntityState.Deleted;
            permit.GlobalService = null;
        }
    }

    private async Task RemoveStevedoringServiceAndInfos(Eblanko permit)
    {
        await dbContext.Entry(permit)
            .Collection(p => p.StevedoringServiceInfos)
            .LoadAsync();
        await dbContext.Entry(permit)
            .Reference(p => p.StevedoringService)
            .LoadAsync();

        foreach (var serviceInfo in permit.StevedoringServiceInfos.ToList())
        {
            dbContext.Entry(serviceInfo).State = EntityState.Deleted;
        }
        permit.StevedoringServiceInfos.Clear();

        if (permit.StevedoringService != null)
        {
            dbContext.Entry(permit.StevedoringService).State = EntityState.Deleted;
            permit.StevedoringService = null;
        }
    }

    private async Task<long> UpdateAsync(Eblanko permit, Eblanko model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            List<EblankoCategory> includedCategories = GetIncludedCategories(model.Category);

            bool isCompany = userResolverService.GetRoles().Contains(SehatiRole.Company);
            bool isAdmin = userResolverService.GetRoles().Contains(SehatiRole.Administrator);

            string currentUserSatkerId = userResolverService.GetSatuanKerjaId();
            string satkerId = model.FkSatuanKerjaId;
            if (!string.IsNullOrWhiteSpace(satkerId) && !isCompany && !isAdmin)
            {
                satkerId = currentUserSatkerId;
            }

            permit.Category = model.Category;
            permit.SubmissionDate = model.SubmissionDate;

            if (model.CompanyType == EblankoCompanyType.User)
            {
                permit.FkCompanyId = model.FkCompanyId;
                permit.FkOwnerId = model.FkOwnerId;
            }
            else
            {
                // clear company
                permit.FkCompanyId = null;
                permit.FkOwnerId = null;
            }

            permit.FkSatuanKerjaId = satkerId;
            permit.UpdatedAt = DateTime.UtcNow;

            // company type
            permit.CompanyType = model.CompanyType;
            permit.BusinessSubject = model.BusinessSubject;
            permit.BusinessSubjectNpwp = model.BusinessSubjectNpwp;

            //Not company
            if (!isCompany)
            {
                permit.Note = model.Note;
            }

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

            permit.Vessel = model.Vessel;
            permit.Port = model.Port;

            permit.MasterCableService = model.MasterCableService;

            // upsert satker code
            if (permit.SatuanKerja != null && model.Payment != null)
            {
                model.Payment.SatkerCode = permit.SatuanKerja.Code;
                model.Payment.EchelonCode = "04";
            }
            // Remove and reset all equipment service info
            dbContext.RemoveRange(permit.EquipmentServiceInfos);
            if (includedCategories.Contains(EblankoCategory.JasaAlat))
            {
                permit.EquipmentServiceInfos = model.EquipmentServiceInfos;
            }
            else
            {
                await RemoveEquipmentServiceAndInfos(permit);
            }

            // Remove and reset all cargo service info
            dbContext.RemoveRange(permit.CargoServiceInfos);
            if (includedCategories.Contains(EblankoCategory.JasaBarang))
            {
                permit.CargoService = model.CargoService;
                permit.CargoServiceInfos = model.CargoServiceInfos;
            }
            else
            {
                await RemoveCargoServiceAndInfos(permit);
            }

            // Remove and reset all vessel service info
            dbContext.RemoveRange(permit.VesselServiceInfos);
            if (includedCategories.Contains(EblankoCategory.JasaKapal))
            {
                permit.VesselServiceInfos = model.VesselServiceInfos;
            }
            else
            {
                await RemoveVesselServiceAndInfos(permit);
            }

            // Remove and reset all sbnp service info
            dbContext.RemoveRange(permit.SbnpServiceInfos);
            if (includedCategories.Contains(EblankoCategory.JasaKenavigasianUangRambu))
            {
                permit.SbnpServiceInfos = model.SbnpServiceInfos;
            }
            else
            {
                await RemoveSbnpServiceAndInfos(permit);
            }

            // Remove and reset all vessel traffic service info
            dbContext.RemoveRange(permit.VesselTrafficServiceInfos);
            if (includedCategories.Contains(EblankoCategory.JasaKenavigasianVesselTrafficService))
            {
                permit.VesselTrafficServiceInfos = model.VesselTrafficServiceInfos;
            }
            else
            {
                await RemoveVesselTrafficServiceAndInfos(permit);
            }

            // Remove and reset all port other service info
            dbContext.RemoveRange(permit.PortOtherServiceInfos);
            if (includedCategories.Contains(EblankoCategory.JasaKepelabuhananLainnya))
            {
                permit.PortOtherServiceInfos = model.PortOtherServiceInfos;
            }
            else
            {
                await RemovePortOtherServiceAndInfos(permit);
            }

            // Remove and reset all waterway usage service info
            dbContext.RemoveRange(permit.WaterwayUsageServiceInfos);
            if (includedCategories.Contains(EblankoCategory.JasaPenggunaanPerairan))
            {
                permit.WaterwayUsageServiceInfos = model.WaterwayUsageServiceInfos;
            }
            else
            {
                await RemoveWaterwayUsageServiceAndInfos(permit);
            }

            // Remove and reset all concession service info
            dbContext.RemoveRange(permit.ConcessionServiceInfos);
            if (includedCategories.Contains(EblankoCategory.JasaKonsesi))
            {
                permit.ConcessionService = model.ConcessionService;
                permit.ConcessionServiceInfos = model.ConcessionServiceInfos;
            }
            else
            {

                await RemoveConcessionServiceAndInfos(permit);
            }

            // Remove and reset all pup service info
            dbContext.RemoveRange(permit.PupServiceInfos);
            if (includedCategories.Contains(EblankoCategory.JasaPerkapalanDanKepelautan))
            {
                permit.PupService = model.PupService;
                permit.PupServiceInfos = model.PupServiceInfos;
            }
            else
            {
                await RemovePupServiceAndInfos(permit);
            }

            // Remove and reset all berthing contribution service info
            dbContext.RemoveRange(permit.BerthingContributionServiceInfos);
            if (includedCategories.Contains(EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal))
            {
                permit.BerthingContributionService = model.BerthingContributionService;
                permit.BerthingContributionServiceInfos = model.BerthingContributionServiceInfos;
            }
            else
            {
                await RemoveBerthingContributionServiceAndInfos(permit);
            }

            // Remove and reset all global service info
            dbContext.RemoveRange(permit.GlobalServiceInfos);
            if (includedCategories.Contains(EblankoCategory.Global))
            {
                permit.GlobalService = model.GlobalService;
                permit.GlobalServiceInfos = model.GlobalServiceInfos;
            }
            else
            {
                await RemoveGlobalServiceAndInfos(permit);
            }

            // Remove and reset all stevedoring service info
            dbContext.RemoveRange(permit.StevedoringServiceInfos);
            if (includedCategories.Contains(EblankoCategory.JasaBongkarMuat))
            {
                permit.StevedoringService = model.StevedoringService;
                permit.StevedoringServiceInfos = model.StevedoringServiceInfos;
            }
            else
            {
                await RemoveStevedoringServiceAndInfos(permit);
            }

            // clear Tariff
            foreach (var paymentDetails in model.Payment.PaymentDetails)
            {
                paymentDetails.Tariff = null;
            }

            permit.Payment = model.Payment;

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

    [HttpGet("{id}/note")]
    public async Task<IList<EblankoNote>> GetAllNotesAsync(long id)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageEblankoRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var nib = userResolverService.GetNib();
        return await layananService.GetAllNotesAsync(id, nib == null ? null : true);
    }

    [HttpPost("{id}/note")]
    public async Task<EblankoNote> CreateNoteAsync(long id, [FromBody] EblankoNote model)
    {
        var permit = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageEblankoInternalRequirement());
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

    private async Task<Eblanko> GetForValidationByIdAsync(long id)
    {
        return await dbContext.Set<Eblanko>()
            .Where(e => e.Id == id)
            .Select(e => new Eblanko
            {
                Id = e.Id,
                LastStatus = e.LastStatus,
                FkOwnerId = e.FkOwnerId,
            })
            .AsNoTracking()
            .FirstAsync();
    }

    [HttpGet("{id}/transaction/last")]
    public async Task<EblankoTransaction> GetLastTransactionAsync(long id)
    {
        var beritaAcara = await GetForValidationByIdAsync(id);
        var authorizationResult = await authorizationService.AuthorizeAsync(User, beritaAcara, new ManageEblankoRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var statuses = GetQueryStrings<int>("st");
        var transaction = await dbContext.Set<EblankoTransaction>()
            .Where(e => e.FkEntityId == id && statuses.Contains((int)e.Status))
            .OrderByDescending(e => e.Id)
            .AsNoTracking()
            .FirstOrDefaultAsync();

        return transaction;
    }

    [HttpGet("{id}/submit")]
    public async Task<long> SubmitAsync(long id)
    {
        // GET CATEGORY FROM ID
        var category = await dbContext.Set<Eblanko>()
            .AsNoTracking()
            .Include(e => e.Owner)
            .Where(e => e.Id == id)
            .Select(e => e.Category)
            .FirstAsync();

        var query = dbContext.Set<Eblanko>()
            .Include(e => e.SatuanKerja)
            .Include(e => e.Payment)
            .Include(e => e.Owner)
            .Where(e => e.Id == id);

        query = GetObjectRelationsByCategory(category, query);
        var permit = await query.FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        if (permit.ProcessInstanceKey != null)
            throw new BadRequestException("Permohonan ini sudah diajukan.");
        if (permit.LastStatus == EblankoStatus.Rejected)
            throw new BadRequestException("Permohonan ini sudah ditolak.");

        string validationErrorMessage = ValidateModel(permit);
        if (!string.IsNullOrEmpty(validationErrorMessage))
            throw new BadRequestException(validationErrorMessage);

        IProcessInstanceResponse response = null;

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            bool isPermit = false;
            permit.Number = string.IsNullOrWhiteSpace(permit.Number)
                ? await layananService.GetNumberAsync(LayananType.Eblanko, permit.SatuanKerja.Code, isPermit)
                : permit.Number;

            string startedBy = GetStartedBy();

            var variables = new Dictionary<string, object>
            {
                { "id", id },
                { "type", LayananType.Eblanko },
                { "started_by", startedBy },
                { "number", permit.Number },
                { "nib", permit.FkCompanyId },
                { "satuan_kerja_code", permit.SatuanKerja.Code }
            };

            response = await layananService.StartWorkflowInstance(SehatiBpmn.Eblanko, JsonConvert.SerializeObject(variables));

            permit.SubmissionDate = DateTime.UtcNow;
            permit.ProcessInstanceKey = response.ProcessInstanceKey;
            permit.ProcessInstanceVersion = response.Version;
            permit.LastStatus = GetLastStatus();

            if (permit.LastStatus == EblankoStatus.VerifiedByTreasurer)
                permit.FkTreasurerId = userResolverService.GetUserName();

            var trans = layananService.GetTransactionModel(permit, GetLastStatus());

            dbContext.Add(trans);
            dbContext.Update(permit);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

            await mediator.Publish(new LayananSubmittedEvent { Number = permit.Number, LayananType = layananType, Company = permit.Owner });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, LayananType = layananType, ApplicantId = permit.FkOwnerId, Status = ((int)this.GetLastStatus()).ToString() });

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

    [HttpGet("task/operator/approval")]
    [Authorize(Policy = SehatiRole.EblankoOperator)]
    public async Task<PaginatedResult<Eblanko>> GetAllOperatorApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = EblankoTask.OperatorVerification;
        var result = await GetAllByTaskAsync();
        return result;
    }

    [HttpGet("task/treasurer/approval")]
    [Authorize(Policy = SehatiRole.EblankoTreasurer)]
    public async Task<PaginatedResult<Eblanko>> GetAllTreasurerApprovalTasksAsync()
    {
        Queries["taskDefinitionId"] = EblankoTask.TreasurerApproval;
        var result = await GetAllByTaskAsync();
        return result;
    }

    private async Task<PaginatedResult<Eblanko>> GetAllByTaskAsync()
    {
        Queries["state"] = TaskState.Created;
        var queries = MergeRequestAndInternalQueries();
        var tasks = await layananService.GetAllTasksAsync(queries);
        var processInstanceKeys = tasks.Select(e => long.Parse(e.ProcessInstanceKey)).ToList();

        var query = (IQueryable<Eblanko>)dbContext.Set<Eblanko>();
        query = await ApplyQueryAsync(query);
        query = query.Where(e => (e.ProcessInstanceKey.HasValue && processInstanceKeys.Contains(e.ProcessInstanceKey.Value)) || e.LastStatus == EblankoStatus.InvoiceGenerated);

        query = ApplyPageAndSort(query);

        var entities = await query.ToListAsync();
        var taskIdDict = tasks.ToDictionary(e => long.Parse(e.ProcessInstanceKey), e => e.Id);
        foreach (var entity in entities)
        {
            taskIdDict.TryGetValue(entity.ProcessInstanceKey.Value, out var taskId);
            entity.TaskId = taskId;
        }

        return new PaginatedResult<Eblanko> { Entities = entities, Count = tasks.Count };
    }

    // # approve operator
    [HttpPost("{id}/operator/approve")]
    [Authorize(Policy = SehatiRole.EblankoOperator)]
    public async Task<IActionResult> ApproveOperatorAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<Eblanko>()
            .Include(e => e.Documents)
            .Include(e => e.Payment).ThenInclude(e => e.PaymentDetails)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageEblankoInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        // should be at least 1 payment detail
        if ((permit.Payment == null || permit.Payment.PaymentDetails == null || permit.Payment.PaymentDetails.Count == 0) && model.Status != ApprovalStatus.Reject)
            throw new BadRequestException("Harap isi PNBP terlebih dahulu.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = EblankoStatus.VerifiedByCoordinator;

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, null, RejectAsync, null);
            await transaction.CommitAsync();

            await mediator.Publish(new EblankoTaskAssignedEvent { Number = permit.Number, LayananType = layananType, NextStatusNumber = (int)EblankoStatus.VerifiedByTreasurer });
            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    // # approve treasurer
    [HttpPost("{id}/treasurer/approve")]
    [Authorize(Policy = SehatiRole.EblankoTreasurer)]
    public async Task<IActionResult> ApproveTreasurerAsync(long id, [FromBody] ApproveTaskDto model)
    {
        var permit = await dbContext.Set<Eblanko>()
            .Include(e => e.Documents)
            .Include(e => e.Payment).ThenInclude(e => e.PaymentDetails)
            .Where(e => e.Id == id)
            .FirstAsync();

        var authorizationResult = await authorizationService.AuthorizeAsync(User, permit, new ManageEblankoInternalRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        // should be at least 1 payment detail
        if ((permit.Payment == null || permit.Payment.PaymentDetails == null || permit.Payment.PaymentDetails.Count == 0) && model.Status != ApprovalStatus.Reject)
            throw new BadRequestException("Harap isi PNBP terlebih dahulu.");

        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var defaultStatus = EblankoStatus.VerifiedByTreasurer;

            var isAdmin = userResolverService.IsAdministrator();
            if (!isAdmin)
                permit.FkTreasurerId = userResolverService.GetUserName();

            await layananService.ApprovalSimpleAsync(permit, model, defaultStatus, null, null, RejectAsync, null);
            await transaction.CommitAsync();

            await mediator.Publish(new LayananTaskEvent { Number = permit.Number, Status = ((int?)permit.LastStatus)?.ToString() });

            return Ok(new RequestResult() { Message = "Success" });
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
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

        var permit = await dbContext.Set<Eblanko>()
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
                var utcNow = DateTime.UtcNow;

                if (permit.Payment != null)
                {
                    if (permit.Payment.FirstDate == null)
                        permit.Payment.FirstDate = utcNow;
                    permit.Payment.Date = utcNow;
                }

                var payment = permit.Payment;
                KemenhubSimponiPaymentRequestDto paymentRequest;

                if (permit.Owner == null)
                {
                    paymentRequest = layananPaymentService.GenerateLayananPaymentRequest(permit, permit.BusinessSubject, NormalizeNpwp(permit.BusinessSubjectNpwp), utcNow);
                }
                else
                {
                    paymentRequest = layananPaymentService.GenerateLayananPaymentRequest(permit, utcNow);
                }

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

                var billing = new EblankoBilling
                {
                    FkBillingId = simponiBilling.Id,
                    FkEntityId = permit.Id
                };

                var trans = layananService.GetTransactionModel(permit, EblankoStatus.BillingGenerated);
                permit.LastStatus = EblankoStatus.BillingGenerated;

                dbContext.Add(trans);
                dbContext.Add(billing);
                dbContext.Update(permit);
                await dbContext.SaveChangesAsync();

                await jobService.CheckBillingStatusWithRetryAsync(new CheckBillingStatusJobDto
                {
                    Id = permit.Id,
                    LayananType = LayananType.Eblanko,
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
                await layananService.SendMessageAsync(EblankoTask.PaidMessage, id.ToString(),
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
            await layananService.SendMessageAsync(EblankoTask.PaidMessage, id.ToString(),
                JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = true })
            );
        }
        else
        {
            var unpaidAutomaticBillings = await dbContext.Set<EblankoBilling>()
                .Include(e => e.Billing)
                .Where(e => e.FkEntityId == id)
                .Where(e => e.Billing.IsManual == false && e.Billing.PaidDate == null && e.Billing.JobCancellationDate == null)
                .AsNoTracking()
                .ToListAsync();

            if (unpaidAutomaticBillings.Count < 2)
                await layananService.SendMessageAsync(EblankoTask.PaidMessage, id.ToString(),
                    JsonConvert.SerializeObject(new { is_billing_status = "renew", is_billing_manual = false })
                );
        }

        return Ok(new RequestResult() { Message = "Success" });
    }

    [HttpPost("upload/file")]
    [HttpPut("upload/file")]
    [Authorize(Policy = SehatiPrivilege.ReadEblanko)]
    public async Task<Upload> UploadFileAsync([FromForm] UploadFileDto model)
    {
        var upload = await uploadController.UploadFileAsync(model, "application/pdf");
        return upload;
    }

    [HttpGet("download/{folder}/{file}")]
    [ResponseCache(Duration = 3600)]
    [Authorize(Policy = SehatiPrivilege.ReadEblanko)]
    public async Task<FileStreamResult> DownloadAsync(string folder, string file)
    {
        var url = $"{folder}/{file}";
        return await uploadController.DownloadAsync(url, Request.Headers.Range);
    }

    private async Task RejectAsync(Eblanko model)
    {
        await CancelAllBillingJobAsync(model);

        Model.Company? company = null;
        if (model.FkOwnerId != null)
        {
            company = await dbContext.Set<Model.Company>()
                .Where(e => e.Id == model.FkOwnerId)
                .Select(e => new Model.Company { Email = e.Email, PhoneNumber = e.PhoneNumber })
                .AsNoTracking()
                .FirstOrDefaultAsync();
        }

        await mediator.Publish(new LayananRejectedEvent { Number = model.Number, LayananType = layananType, Company = company });
    }

    [HttpGet("{id}/invoice/generate")]
    [Authorize(Policy = SehatiRole.Administrator)]
    public async Task<long> GenerateInvoiceAsync(long id)
    {
        var permit = await dbContext.Set<Eblanko>()
            .Include(e => e.Owner).ThenInclude(e => e.Region)
            .Include(e => e.Payment).ThenInclude(e => e.PaymentDetails).ThenInclude(e => e.Tariff)
            .Include(e => e.Billings).ThenInclude(e => e.Billing)
            .Include(e => e.SatuanKerja)
            .Include(e => e.Treasurer)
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
            var trans = layananService.GetTransactionModel(permit, EblankoStatus.InvoiceGenerated);
            permit.LastStatus = EblankoStatus.InvoiceGenerated;

            dbContext.Add(document);
            dbContext.Add(trans);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();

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
        var permit = await dbContext.Set<Eblanko>()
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
            var trans = layananService.GetTransactionModel(permit, EblankoStatus.Finished);
            permit.LastStatus = EblankoStatus.Finished;

            dbContext.Add(document);
            dbContext.Add(trans);

            await dbContext.SaveChangesAsync();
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

    private async Task<EblankoDocument> GenerateInvoiceDocumentAsync(Eblanko permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        Company company = permit.Owner ?? new Company
        {
            Name = permit.BusinessSubject,
            Npwp = permit.BusinessSubjectNpwp,
        };

        var request = new ReportInvoiceDto
        {
            PermitNumber = permit.Number,
            LayananType = LayananType.Eblanko,
            Company = company,
            Payment = permit.Payment,
            Billing = billing,
            SatuanKerja = permit.SatuanKerja,
            Treasurer = permit.Treasurer,
            Notes = permit.Note,
            BusinessSubject = permit.BusinessSubject,
            BusinessSubjectNpwp = permit.BusinessSubjectNpwp,
        };

        using var documentStream = await documentService.GenerateEblankoInvoiceAsync(request, 11);
        var fileName = "eblanko-invoice-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new EblankoDocument
        {
            Type = EblankoDocumentType.Invoice,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task<EblankoDocument> GenerateReceiptDocumentAsync(Eblanko permit, long billingId)
    {
        var billings = permit.Billings.Select(e => e.Billing).ToList();
        var billing = billings.Where(e => e.Id == billingId).First();

        Company company = permit.Owner ?? new Company
        {
            Name = permit.BusinessSubject,
            Npwp = permit.BusinessSubjectNpwp,
        };

        var request = new ReportReceiptDto
        {
            Number = permit.Number,
            LayananType = LayananType.Eblanko,
            Company = company,
            Payment = permit.Payment,
            Billing = billing,
            BusinessSubject = permit.BusinessSubject,
            BusinessSubjectNpwp = permit.BusinessSubjectNpwp,
        };

        using var documentStream = await documentService.GenerateEblankoReceiptAsync(request, 11);
        var fileName = "eblanko-receipt-" + Guid.NewGuid().ToString("N") + ".pdf";
        uploadController.uploadPath = publicUploadPath;
        var upload = await uploadController.UploadFileAsync(documentStream, fileName, documentStream.Length, UploadType.Document);
        var document = new EblankoDocument
        {
            Type = EblankoDocumentType.Receipt,
            FkEntityId = permit.Id,
            FkUploadId = upload.Id,
        };

        return document;
    }

    private async Task CancelAllBillingJobAsync(Eblanko permit)
    {
        var toBeJobCancelledBillings = await dbContext.Set<EblankoBilling>()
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

    protected override Task<IQueryable<Eblanko>> ApplyQueryAsync(IQueryable<Eblanko> query)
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
                || EF.Functions.ILike(e.Company.Name, "%" + keywords + "%"));

        query = ApplyRoleFilter(query);

        query = query.AsNoTracking();

        return base.ApplyQueryAsync(query);
    }

    protected IQueryable<Eblanko> ApplyRoleFilter(IQueryable<Eblanko> query)
    {
        var nib = userResolverService.GetNib();
        var userId = userResolverService.GetNameIdentifier();
        var isAdmin = userResolverService.IsAdministrator();
        var isOperator = userResolverService.GetRoles().Contains(SehatiRole.EblankoOperator);
        var isTreasurer = userResolverService.GetRoles().Contains(SehatiRole.EblankoTreasurer);

        if (!string.IsNullOrWhiteSpace(nib))
            query = query.Where(e => e.FkOwnerId == nib);
        else if (!isAdmin && !isOperator && !isTreasurer)
            query = query.Where(e => e.LastStatus != null);

        return query;
    }

    protected IQueryable<Eblanko> ApplyCompleteQuery(IQueryable<Eblanko> query)
    {
        EblankoCategory eblankoCategory = EblankoCategory.None; // default
        string category = GetQueryString<string>("category");
        if (!string.IsNullOrWhiteSpace(category))
        {
            _ = Enum.TryParse(category, out eblankoCategory);
        }

        // common query
        query = query
            .Include(e => e.Documents).ThenInclude(e => e.Upload)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Payment).ThenInclude(e => e.PaymentDetails).ThenInclude(e => e.Tariff)
            .Include(e => e.SatuanKerja)
            .Include(e => e.Vessel)
            .Include(e => e.Port)
            .Include(e => e.CargoService)
            .Include(e => e.CargoServiceInfos)
            .Include(e => e.VesselServiceInfos)
            .Include(e => e.SbnpServiceInfos)
            .Include(e => e.EquipmentServiceInfos)
            .Include(e => e.PortOtherServiceInfos)
            .Include(e => e.WaterwayUsageServiceInfos)
            .Include(e => e.ConcessionService)
            .Include(e => e.ConcessionServiceInfos)
            .Include(e => e.VesselTrafficServiceInfos)
            .Include(e => e.PupService).ThenInclude(x => x.Pup)
            .Include(e => e.PupServiceInfos)
            .Include(e => e.BerthingContributionService)
            .Include(e => e.BerthingContributionServiceInfos)
            .Include(e => e.MasterCableService)
            .Include(e => e.GlobalService)
            .Include(e => e.GlobalServiceInfos)
            .Include(e => e.StevedoringService)
            .Include(e => e.StevedoringServiceInfos);

        return query;
    }

    protected IQueryable<Eblanko> ApplyViewQuery(IQueryable<Eblanko> query)
    {
        EblankoCategory eblankoCategory = EblankoCategory.None; // default
        string category = GetQueryString<string>("category");
        if (!string.IsNullOrWhiteSpace(category))
        {
            _ = Enum.TryParse(category, out eblankoCategory);
        }

        // common query
        query = query
          .Include(e => e.Documents).ThenInclude(e => e.Upload)
          .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

        query = GetObjectRelationsByCategory(eblankoCategory, query);

        return query;
    }

    protected IQueryable<Eblanko> ApplyEditQuery(IQueryable<Eblanko> query)
    {
        query = query
            .Include(e => e.Documents)
            .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
            .Include(e => e.Payment).ThenInclude(e => e.PaymentDetails).ThenInclude(e => e.Tariff);

        return query;
    }

    protected IQueryable<Eblanko> ApplyListQuery(IQueryable<Eblanko> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        bool isCompany = userResolverService.GetRoles().Contains(SehatiRole.Company);

        if (!isCompany)
        {
            query = query.Include(e => e.Payment)
                         .Include(e => e.Billings).ThenInclude(e => e.Billing);
        }


        return query;
    }

    protected IQueryable<Eblanko> ApplyTaskListQuery(IQueryable<Eblanko> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents).ThenInclude(e => e.Upload);

        bool isCompany = userResolverService.GetRoles().Contains(SehatiRole.Company);

        if (!isCompany)
        {
            query = query.Include(e => e.Payment)
                         .Include(e => e.Billings).ThenInclude(e => e.Billing);
        }

        return query;
    }

    protected IQueryable<Eblanko> ApplyReportQuery(IQueryable<Eblanko> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Documents);

        query = query.AsSplitQuery();

        return query;
    }

    private IQueryable<Eblanko> GetObjectRelationsByCategory(EblankoCategory eblankoCategory, IQueryable<Eblanko> query)
    {
        List<EblankoCategory> includedCategories = GetIncludedCategories(eblankoCategory);

        query = query
              .Include(e => e.Vessel)
              .Include(e => e.Port);

        if (includedCategories.Contains(EblankoCategory.JasaAlat))
        {
            query = query
                .Include(e => e.EquipmentServiceInfos);
        }

        if (includedCategories.Contains(EblankoCategory.JasaBarang))
        {
            query = query
                .Include(e => e.CargoService)
                .Include(e => e.CargoServiceInfos);
        }

        if (includedCategories.Contains(EblankoCategory.JasaKapal))
        {
            query = query
                .Include(e => e.VesselServiceInfos);
        }

        if (includedCategories.Contains(EblankoCategory.JasaKenavigasianUangRambu))
        {
            query = query
                .Include(e => e.SbnpServiceInfos);
        }

        if (includedCategories.Contains(EblankoCategory.JasaKenavigasianVesselTrafficService))
        {
            query = query
                .Include(e => e.VesselTrafficServiceInfos);
        }

        if (includedCategories.Contains(EblankoCategory.JasaKepelabuhananLainnya))
        {
            query = query
                .Include(e => e.PortOtherServiceInfos);
        }

        if (includedCategories.Contains(EblankoCategory.JasaPenggunaanPerairan))
        {
            query = query
                .Include(e => e.WaterwayUsageServiceInfos);
        }

        if (includedCategories.Contains(EblankoCategory.JasaKonsesi))
        {
            query = query
                .Include(e => e.ConcessionService)
                .Include(e => e.ConcessionServiceInfos);
        }

        if (includedCategories.Contains(EblankoCategory.JasaPerkapalanDanKepelautan))
        {
            query = query
                .Include(e => e.PupService).ThenInclude(x => x.Pup)
                .Include(e => e.PupServiceInfos);
        }

        if (includedCategories.Contains(EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal))
        {
            query = query
                .Include(e => e.BerthingContributionService)
                .Include(e => e.BerthingContributionServiceInfos);
        }

        if (includedCategories.Contains(EblankoCategory.JasaMasterKabel))
        {
            query = query
                .Include(e => e.MasterCableService);
        }

        if (includedCategories.Contains(EblankoCategory.Global))
        {
            query = query
                .Include(e => e.GlobalService)
                .Include(e => e.GlobalServiceInfos);
        }

        if (includedCategories.Contains(EblankoCategory.JasaBongkarMuat))
        {
            query = query
                .Include(e => e.StevedoringService)
                .Include(e => e.StevedoringServiceInfos);
        }

        return query;
    }

    private string GetStartedBy()
    {
        var userRoles = userResolverService.GetRoles();

        // treasurer
        var isTreasurer = userRoles.Contains(SehatiRole.EblankoTreasurer);
        if (isTreasurer) return "treasurer";

        // operator
        var isOperator = userRoles.Contains(SehatiRole.EblankoOperator);
        if (isOperator) return "operator";

        // company
        return "company";
    }

    private EblankoStatus GetLastStatus()
    {
        var userRoles = userResolverService.GetRoles();

        // treasurer
        var isTreasurer = userRoles.Contains(SehatiRole.EblankoTreasurer);
        if (isTreasurer) return EblankoStatus.VerifiedByTreasurer;

        // operator
        var isOperator = userRoles.Contains(SehatiRole.EblankoOperator);
        if (isOperator) return EblankoStatus.VerifiedByCoordinator;

        // company
        return EblankoStatus.Submitted;
    }

    private string ValidateModel(Eblanko model)
    {
        EblankoCategory eblankoCategory = model.Category;

        List<EblankoCategory> includedCategories = GetIncludedCategories(eblankoCategory);

        if (includedCategories.Contains(EblankoCategory.JasaAlat) && (model.EquipmentServiceInfos == null || model.EquipmentServiceInfos.Count == 0))
            return "Layanan Jasa Alat harus diisi.";

        if (includedCategories.Contains(EblankoCategory.JasaBarang) && (model.CargoServiceInfos == null || model.CargoServiceInfos.Count == 0))
            return "Layanan Jasa Barang harus diisi.";

        if (includedCategories.Contains(EblankoCategory.JasaKapal) && (model.VesselServiceInfos == null || model.VesselServiceInfos.Count == 0))
            return "Layanan Jasa Kapal harus diisi.";

        if (includedCategories.Contains(EblankoCategory.JasaKenavigasianUangRambu) && (model.SbnpServiceInfos == null || model.SbnpServiceInfos.Count == 0))
            return "Layanan Jasa SBNP harus diisi.";

        if (includedCategories.Contains(EblankoCategory.JasaKenavigasianVesselTrafficService) && (model.VesselTrafficServiceInfos == null || model.VesselTrafficServiceInfos.Count == 0))
            return "Layanan Jasa Vessel Traffic Service harus diisi.";

        if (includedCategories.Contains(EblankoCategory.JasaKepelabuhananLainnya) && (model.PortOtherServiceInfos == null || model.PortOtherServiceInfos.Count == 0))
            return "Layanan Jasa Kepelabuhanan Lainnya harus diisi.";

        if (includedCategories.Contains(EblankoCategory.JasaPenggunaanPerairan) && (model.WaterwayUsageServiceInfos == null || model.WaterwayUsageServiceInfos.Count == 0))
            return "Layanan Jasa Penggunaan Perairan harus diisi.";

        if (includedCategories.Contains(EblankoCategory.JasaKonsesi) && (model.ConcessionServiceInfos == null || model.ConcessionServiceInfos.Count == 0))
            return "Layanan Jasa Konsesi harus diisi.";

        if (includedCategories.Contains(EblankoCategory.JasaPerkapalanDanKepelautan) && (model.PupServiceInfos == null || model.PupServiceInfos.Count == 0))
            return "Layanan Jasa Perkapalan dan Kepelautan harus diisi.";

        if (includedCategories.Contains(EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal) && (model.BerthingContributionServiceInfos == null || model.BerthingContributionServiceInfos.Count == 0))
            return "Layanan Kontribusi Pelayanan Jasa Pemanduan dan Penundaan Kapal harus diisi.";

        if (includedCategories.Contains(EblankoCategory.Global) && (model.GlobalServiceInfos == null || model.GlobalServiceInfos.Count == 0))
            return "Layanan Parkir harus diisi.";

        if (includedCategories.Contains(EblankoCategory.JasaBongkarMuat) && (model.StevedoringServiceInfos == null || model.StevedoringServiceInfos.Count == 0))
            return "Layanan Bongkar Muat harus diisi.";

        return string.Empty;
    }

    private List<EblankoCategory> GetIncludedCategories(EblankoCategory eblankoCategory)
    {
        List<EblankoCategory> categories = new List<EblankoCategory>();

        if ((eblankoCategory & EblankoCategory.JasaAlat) > 0)
        {
            categories.Add(EblankoCategory.JasaAlat);
        }

        if ((eblankoCategory & EblankoCategory.JasaBarang) > 0)
        {
            categories.Add(EblankoCategory.JasaBarang);
        }

        if ((eblankoCategory & EblankoCategory.JasaKapal) > 0)
        {
            categories.Add(EblankoCategory.JasaKapal);
        }

        if ((eblankoCategory & EblankoCategory.JasaKenavigasianUangRambu) > 0)
        {
            categories.Add(EblankoCategory.JasaKenavigasianUangRambu);
        }

        if ((eblankoCategory & EblankoCategory.JasaKenavigasianVesselTrafficService) > 0)
        {
            categories.Add(EblankoCategory.JasaKenavigasianVesselTrafficService);
        }

        if ((eblankoCategory & EblankoCategory.JasaKepelabuhananLainnya) > 0)
        {
            categories.Add(EblankoCategory.JasaKepelabuhananLainnya);
        }

        if ((eblankoCategory & EblankoCategory.JasaPenggunaanPerairan) > 0)
        {
            categories.Add(EblankoCategory.JasaPenggunaanPerairan);
        }

        if ((eblankoCategory & EblankoCategory.JasaKonsesi) > 0)
        {
            categories.Add(EblankoCategory.JasaKonsesi);
        }

        if ((eblankoCategory & EblankoCategory.JasaPerkapalanDanKepelautan) > 0)
        {
            categories.Add(EblankoCategory.JasaPerkapalanDanKepelautan);
        }

        if ((eblankoCategory & EblankoCategory.JasaBongkarMuat) > 0)
        {
            categories.Add(EblankoCategory.JasaBongkarMuat);
        }

        if ((eblankoCategory & EblankoCategory.JasaMasterKabel) > 0)
        {
            categories.Add(EblankoCategory.JasaMasterKabel);
        }

        if ((eblankoCategory & EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal) > 0)
        {
            categories.Add(EblankoCategory.KontribusiPelayananJasaPemanduanDanPenundaanKapal);
        }

        if ((eblankoCategory & EblankoCategory.Global) > 0)
        {
            categories.Add(EblankoCategory.Global);
        }

        return categories;
    }

    /**
     * this function will remove dash, dot, and space from npwp
     */
    private string NormalizeNpwp(string npwp)
    {
        if (string.IsNullOrWhiteSpace(npwp))
            return npwp;

        npwp = npwp.Replace("-", "");
        npwp = npwp.Replace(".", "");
        npwp = npwp.Replace(" ", "");

        return npwp;
    }
}
