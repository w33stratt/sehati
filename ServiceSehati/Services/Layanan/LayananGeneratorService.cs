using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Model;
using Model.Layanan;
using Model.Oss;
using Model.Oss.Dto;
using ServiceSehati.Controllers;
using ServiceSehati.Data;
using ServiceSehati.Helpers;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Model.Layanan.TERSUS.Pengoperasian;
using Model.Layanan.TERSUS.Pembangunan;
using Model.Layanan.TERSUS.Pengembangan;
using Model.Layanan.TERSUS.PerpanjanganPembangunan;
using Model.Layanan.TERSUS.PerpanjanganPengembangan;
using Model.Layanan.TERSUS.PerpanjanganPengoperasian;
using Model.Layanan.TERSUS.Penyesuaian;
using Model.Layanan.TUKS.Pengoperasian;
using Model.Layanan.TUKS.Pembangunan;
using Model.Layanan.TUKS.Pengembangan;
using Model.Layanan.TUKS.PerpanjanganPembangunan;
using Model.Layanan.TUKS.PerpanjanganPengembangan;
using Model.Layanan.TUKS.PerpanjanganPengoperasian;
using Model.Layanan.TUKS.Penyesuaian;
using Model.Layanan.KerjaKeruk;
using Model.Layanan.KerjaKerukReklamasi;
using Model.Layanan.KerjaReklamasi;
using Model.Layanan.PemanfaatanInstalasiPerairan;
using Model.Layanan.PembangunanInstalasiPerairan;
using Model.Layanan.PembongkaranInstalasiPerairan;
using Model.Layanan.Sutt;
using Model.Layanan.Salvage;

namespace ServiceSehati.Services.Layanan;

public class LayananGeneratorService
{
    private readonly SehatiDbContext dbContext;
    private readonly ILogger<LayananGeneratorService> logger;
    private readonly CompanyController companyController;

    public LayananGeneratorService(
        SehatiDbContext dbContext,
        ILogger<LayananGeneratorService> logger,
        CompanyController companyController
        )
    {
        this.dbContext = dbContext;
        this.logger = logger;
        this.companyController = companyController;
    }

    public async Task GenerateAsync(ReceiveNibRequestDto model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var nibData = model.Data;

            // CHECK EXISTING COMPANY
            var isCompanyExist = await dbContext.Set<Company>()
                .Where(e => e.Id == nibData.Nib)
                .AsNoTracking()
                .AnyAsync();

            if (!isCompanyExist)
                await companyController.SyncAsync(nibData.Nib);

            var layananCodes = await dbContext.Set<LayananCode>()
                .AsNoTracking()
                .ToListAsync();

            var ossCodes = layananCodes.Select(e => e.OssCode).ToList();

            // FILTER CHECKLIST BY LICENSE CODES AND LICENSE DATE AND ID IZIN STARTS FROM
            var checklists = nibData.Checklists
                .Where(e => ossCodes.Contains(e.LicenseCode))
                .Where(e => e.LicenseNumber == null || e.LicenseNumber == "-")
                .Where(e => e.LicenseIdDate.Date > new DateTime(2024, 6, 1).Date)
                .ToList();

            if (checklists.Count == 0)
                return;

            var toBeInsertedEntities = new List<ILayananOss>();
            var toBeInsertedOssLicenseLayananTypes = new List<OssLicenseLayananType>();

            foreach (var checklist in checklists)
            {
                var project = nibData.Projects.Where(e => e.Id == checklist.ProjectId).First();
                var layananType = layananCodes
                    .Where(e => e.OssCode == checklist.LicenseCode)
                    .Select(e => e.Type)
                    .First();

                ILayananOss entity;
                bool isExist;
                OssLicenseLayananType ossLicenseLayananType = new() { LayananType = layananType, OssLicenseId = checklist.LicenseId };

                switch (layananType)
                {
                    case LayananType.PembangunanTersus:
                        isExist = await IsPermohonanExistAsync<PembangunanTersus>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new PembangunanTersus() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PengembanganTersus:
                        isExist = await IsPermohonanExistAsync<PengembanganTersus>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new PengembanganTersus() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PengoperasianTersus:
                        isExist = await IsPermohonanExistAsync<PengoperasianTersus>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new PengoperasianTersus() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PerpanjanganPengoperasianTersus:
                        isExist = await IsPermohonanExistAsync<PerpanjanganPengoperasianTersus>(checklist.LicenseId);
                        if (isExist)
                            break;
                        entity = new PerpanjanganPengoperasianTersus() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PerpanjanganPembangunanTersus:
                        isExist = await IsPermohonanExistAsync<PerpanjanganPembangunanTersus>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new PerpanjanganPembangunanTersus() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PerpanjanganPengembanganTersus:
                        isExist = await IsPermohonanExistAsync<PerpanjanganPengembanganTersus>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new PerpanjanganPengembanganTersus() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PenyesuaianTersus:
                        isExist = await IsPermohonanExistAsync<PenyesuaianTersus>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new PenyesuaianTersus() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;

                    case LayananType.PembangunanTuks:
                        isExist = await IsPermohonanExistAsync<PembangunanTuks>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new PembangunanTuks() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PengembanganTuks:
                        isExist = await IsPermohonanExistAsync<PengembanganTuks>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new PengembanganTuks() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PengoperasianTuks:
                        isExist = await IsPermohonanExistAsync<PengoperasianTuks>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new PengoperasianTuks() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PerpanjanganPengoperasianTuks:
                        isExist = await IsPermohonanExistAsync<PerpanjanganPengoperasianTuks>(checklist.LicenseId);
                        if (isExist)
                            break;
                        entity = new PerpanjanganPengoperasianTuks() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PerpanjanganPembangunanTuks:
                        isExist = await IsPermohonanExistAsync<PerpanjanganPembangunanTuks>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new PerpanjanganPembangunanTuks() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PerpanjanganPengembanganTuks:
                        isExist = await IsPermohonanExistAsync<PerpanjanganPengembanganTuks>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new PerpanjanganPengembanganTuks() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PenyesuaianTuks:
                        isExist = await IsPermohonanExistAsync<PenyesuaianTuks>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new PenyesuaianTuks() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;

                    // kepelabuhan
                    case LayananType.KerjaKeruk:
                        isExist = await IsPermohonanExistAsync<KerjaKeruk>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new KerjaKeruk() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib, LayananType = LayananType.KerjaKeruk };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.KerjaReklamasi:
                        isExist = await IsPermohonanExistAsync<KerjaReklamasi>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new KerjaReklamasi() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib, LayananType = LayananType.KerjaReklamasi };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.KerjaKerukReklamasi:
                        isExist = await IsPermohonanExistAsync<KerjaKerukReklamasi>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new KerjaKerukReklamasi() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib, LayananType = LayananType.KerjaKerukReklamasi };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PerpanjanganKerjaKeruk:
                        isExist = await IsPermohonanExistAsync<KerjaKeruk>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new KerjaKeruk() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib, LayananType = LayananType.PerpanjanganKerjaKeruk };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PerpanjanganKerjaReklamasi:
                        isExist = await IsPermohonanExistAsync<KerjaReklamasi>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new KerjaReklamasi() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib, LayananType = LayananType.PerpanjanganKerjaReklamasi };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PerpanjanganKerjaKerukReklamasi:
                        isExist = await IsPermohonanExistAsync<KerjaKerukReklamasi>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new KerjaKerukReklamasi() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib, LayananType = LayananType.PerpanjanganKerjaKerukReklamasi };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;

                    // Pba
                    case LayananType.PembangunanInstalasiPerairan:
                        isExist = await IsPermohonanExistAsync<PembangunanInstalasiPerairan>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new PembangunanInstalasiPerairan() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PembongkaranInstalasiPerairan:
                        isExist = await IsPermohonanExistAsync<PembongkaranInstalasiPerairan>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new PembongkaranInstalasiPerairan() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.Sutt:
                        isExist = await IsPermohonanExistAsync<Sutt>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new Sutt() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.PemanfaatanInstalasiPerairan:
                        isExist = await IsPermohonanExistAsync<PemanfaatanInstalasiPerairan>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new PemanfaatanInstalasiPerairan() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;
                    case LayananType.Salvage:
                        isExist = await IsPermohonanExistAsync<Salvage>(checklist.LicenseId);
                        if (isExist)
                            break;

                        entity = new Salvage() { FkCompanyId = nibData.Nib, FkOwnerId = nibData.Nib };
                        SetPermohonanValue(entity, nibData, project, checklist);
                        toBeInsertedEntities.Add(entity);
                        toBeInsertedOssLicenseLayananTypes.Add(ossLicenseLayananType);
                        break;

                    default:
                        throw new NotImplementedException();
                }
            }

            dbContext.AddRange(toBeInsertedEntities);
            dbContext.AddRange(toBeInsertedOssLicenseLayananTypes);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    private void SetPermohonanValue(
        ILayananOss entity,
        ReceiveNibRequestDataDto model,
        OssProjectDto project,
        OssChecklistDto checklist
        )
    {
        var location = project.Location.FirstOrDefault();

        entity.OssId = model.OssId;
        entity.OssLicenseId = checklist.LicenseId;
        entity.OssLicenseNumber = checklist.LicenseNumber;
        entity.OssLicenseCode = checklist.LicenseCode;
        entity.OssRegionId = checklist.RegionId;
        entity.OssProjectId = project.Id;
        entity.OssProjectNumber = project.Number;
        entity.OssProjectRegionId = LayananHelper.DeserializeOssRegionId(location?.RegionId);
        entity.OssProjectAddress = location?.Address;
        entity.OssSector = project.Sector;
        entity.OssKbliDescription = project.KbliDescription;
        entity.OssKbliId = project.Kbli;
    }

    private async Task<bool> IsPermohonanExistAsync<T>(string ossLicenseId)
        where T : class, ILayananOss
    {
        var result = await dbContext.Set<T>()
            .Where(e => e.OssLicenseId == ossLicenseId)
            .AsNoTracking()
            .AnyAsync();

        return result;
    }
}
