using FluentValidation;
using LinqKit;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using MicrovacWebCore.Helpers;
using Model;
using Model.Constant;
using Model.Dto;
using Model.Layanan;
using Model.Layanan.TERSUS.Base;
using Model.Layanan.TERSUS.Pembangunan;
using Model.Layanan.TERSUS.Pengembangan;
using Model.Layanan.TERSUS.Pengoperasian;
using Model.Layanan.TERSUS.Penyesuaian;
using Model.Layanan.TERSUS.PerpanjanganPembangunan;
using Model.Layanan.TERSUS.PerpanjanganPengembangan;
using Model.Layanan.TERSUS.PerpanjanganPengoperasian;
using ServiceSehati.Data;
using ServiceSehati.Helpers;
using ServiceSehati.Services;
using ServiceSehati.Validators;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/tersus")]
    [Authorize(Policy = "Bearer")]
    public class TersusController : CrudControllerAsync<Tersus, long>
    {
        private readonly ILogger<TersusController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly SehatiUploadController uploadController;
        private readonly UserResolverService userResolverService;
        private readonly string uploadPath = "Assets/Tersus/Public";

        public TersusController(
            SehatiDbContext dbContext,
            ILogger<TersusController> logger,
            IAuthorizationService authorizationService,
            UserResolverService userResolverService,
            SehatiUploadController uploadController
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.userResolverService = userResolverService;

            this.uploadController = uploadController;
            this.uploadController.uploadPath = uploadPath;
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<IList<Tersus>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiPrivilege.ReadTersus)]
        public override Task<Tersus> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [HttpGet("{id}/permit-document")]
        public async Task<ILayananDocument> GetPermitDocumentAsync(long id)
        {
            var nib = userResolverService.GetNib();
            if (!string.IsNullOrWhiteSpace(nib))
                throw new ForbiddenException();

            var query = (IQueryable<Tersus>)dbContext.Set<Tersus>();
            query = query
                .Include(e => e.Pembangunan).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
                .Include(e => e.Pengembangan).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
                .Include(e => e.Pengoperasian).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
                .Include(e => e.PerpanjanganPengoperasian).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
                .Include(e => e.PerpanjanganPembangunan).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
                .Include(e => e.PerpanjanganPengembangan).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
                .Include(e => e.Penyesuaian).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload);

            query = query.Where(e => e.Id == id);

            var tersus = await query.FirstAsync();
            ILayananDocument document;

            if (tersus.Pembangunan != null)
                document = tersus.Pembangunan.Documents.FirstOrDefault(e => e.Type == PembangunanTersusDocumentType.SuratIjin);
            else if (tersus.Pengembangan != null)
                document = tersus.Pengembangan.Documents.FirstOrDefault(e => e.Type == PengembanganTersusDocumentType.SuratIjin);
            else if (tersus.Pengoperasian != null)
                document = tersus.Pengoperasian.Documents.FirstOrDefault(e => e.Type == PengoperasianTersusDocumentType.SuratIjin);
            else if (tersus.PerpanjanganPengoperasian != null)
                document = tersus.PerpanjanganPengoperasian.Documents.FirstOrDefault(e => e.Type == PerpanjanganPengoperasianTersusDocumentType.SuratIjin);
            else if (tersus.PerpanjanganPembangunan != null)
                document = tersus.PerpanjanganPembangunan.Documents.FirstOrDefault(e => e.Type == PerpanjanganPembangunanTersusDocumentType.SuratIjin);
            else if (tersus.PerpanjanganPengembangan != null)
                document = tersus.PerpanjanganPengembangan.Documents.FirstOrDefault(e => e.Type == PerpanjanganPengembanganTersusDocumentType.SuratIjin);
            else if (tersus.Penyesuaian != null)
                document = tersus.Penyesuaian.Documents.FirstOrDefault(e => e.Type == PenyesuaianTersusDocumentType.SuratIjin);
            else
                throw new BadRequestException();

            return document;
        }

        // FEASIBLE TERSUS FOR BERITA ACARA EXCEPT PEMBANGUNAN
        [HttpGet("feasible/layanan/{layananType}")]
        [Authorize(Policy = SehatiRole.Company)]
        public async Task<IList<Tersus>> GetAllFeasibleAsync(LayananType layananType)
        {
            var isAdmin = userResolverService.IsAdministrator();
            var nib = userResolverService.GetNib();

            var query = (IQueryable<Tersus>)dbContext.Set<Tersus>();
            query = query           
                .Include(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

            query = query
                .Where(e => e.InvalidatedDate == null)
                .Where(e => e.Status == TersusStatus.Final);

            var predicate = PredicateBuilder.New<Tersus>(false);

            if (layananType == LayananType.BaPengembanganTersus)
            {
                predicate = predicate.Or(e => e.LayananType == LayananType.PengoperasianTersus);
                predicate = predicate.Or(e => e.LayananType == LayananType.PerpanjanganPengoperasianTersus);
                predicate = predicate.Or(e => e.LayananType == LayananType.PenyesuaianTersus);
            }
            else if (layananType == LayananType.BaPengoperasianTersus)
            {
                predicate = predicate.Or(e => e.LayananType == LayananType.PembangunanTersus);
                predicate = predicate.Or(e => e.LayananType == LayananType.PengembanganTersus);
                predicate = predicate.Or(e => e.LayananType == LayananType.PerpanjanganPembangunanTersus);
                predicate = predicate.Or(e => e.LayananType == LayananType.PerpanjanganPengembanganTersus);
            }
            else if (layananType == LayananType.BaPerpanjanganPembangunanTersus)
            {
                predicate = predicate.Or(e => e.LayananType == LayananType.PembangunanTersus);
                predicate = predicate.Or(e => e.LayananType == LayananType.PerpanjanganPembangunanTersus);
            }
            else if (layananType == LayananType.BaPerpanjanganPengembanganTersus)
            {
                predicate = predicate.Or(e => e.LayananType == LayananType.PengembanganTersus);
                predicate = predicate.Or(e => e.LayananType == LayananType.PerpanjanganPengembanganTersus);
            }
            else if (layananType == LayananType.BaPerpanjanganPengoperasianTersus)
            {
                predicate = predicate.Or(e => e.LayananType == LayananType.PengoperasianTersus);
                predicate = predicate.Or(e => e.LayananType == LayananType.PerpanjanganPengoperasianTersus);
                predicate = predicate.Or(e => e.LayananType == LayananType.PenyesuaianTersus);
            }
            else if (layananType == LayananType.BaPenyesuaianTersus)
            {
                predicate = predicate.Or(e => e.LayananType == LayananType.PengoperasianTersus);
                predicate = predicate.Or(e => e.LayananType == LayananType.PerpanjanganPengoperasianTersus);
                predicate = predicate.Or(e => e.LayananType == LayananType.PenyesuaianTersus);
            }

            query = query.Where(predicate);

            if (!isAdmin)
                query = query.Where(e => e.FkOwnerId == nib);

            var pageBegin = GetQueryString<int>("page", 1);
            var pageLength = GetQueryString<int>("perPage", 0);

            query = query.GroupBy(e => e.Key).Select(e => e.OrderByDescending(x => x.Id).FirstOrDefault());
            query = Page(query, pageBegin, pageLength);

            var result = await query.ToListAsync();
            return result;
        }

        [HttpGet("token/{token}")]
        [Authorize(Policy = SehatiRole.Company)]
        public async Task<Tersus> GetByTokenAsync(string token)
        {
            var nib = userResolverService.GetNib();
            var tersusId = await dbContext.Set<PemindahanTersus>()
                .AsNoTracking()
                .Where(e => e.FkCompanyId == nib && e.Token == token)
                .Select(e => e.FkTersusId)
                .FirstAsync();

            var query = dbContext.Set<Tersus>().Where(e => e.Id == tersusId);
            query = ApplyCompleteQuery(query);
            var tersus = await query.FirstOrDefaultAsync();

            return tersus;
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override async Task<long> PostAsync([FromBody] Tersus model)
        {
            return await CreateAsync(model, true);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override async Task<long> PutAsync([FromBody] Tersus model)
        {
            return await UpdateAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }

        [HttpPost("upload/file")]
        [HttpPut("upload/file")]
        public async Task<Upload> UploadFileAsync([FromForm] UploadFileDto model)
        {
            var upload = await uploadController.UploadFileAsync(model, "application/pdf");
            return upload;
        }

        [HttpGet("download/{folder}/{file}")]
        [ResponseCache(Duration = 3600)]
        public async Task<FileStreamResult> DownloadAsync(string folder, string file)
        {
            var url = $"{folder}/{file}";
            return await uploadController.DownloadAsync(url, Request.Headers.Range);
        }

        [NonAction]
        [NotGenerated]
        public async Task<long> CreateAsync(Tersus model, bool newKey = false, bool validateDocuments = true, bool isSubmitted = false)
        {
            if (!isSubmitted)
            {
                var validator = new CreateTersusValidator(validateDocuments);
                await validator.ValidateAndThrowAsync(model);
            }
            else
            {
                var validator = new UpdateTersusValidator(true, validateDocuments);
                await validator.ValidateAndThrowAsync(model);
            }

            model.Id = 0;
            model.Key = newKey ? Guid.NewGuid().ToString() : model.Key;
            model.InvalidatedDate = null;

            // SET RELATIONSHIPS TO NULL
            model.Region = null;
            model.ProjectRegion = null;
            model.Port = null;
            model.Terminal = null;
            model.PortAuthority = null;
            model.NavigationDistrict = null;
            model.Company = null;
            model.Owner = null;
            model.BeritaAcaraPembangunan = null;
            model.BeritaAcaraPengembangan = null;
            model.BeritaAcaraPengoperasian = null;
            model.BeritaAcaraPerpanjanganPembangunan = null;
            model.BeritaAcaraPerpanjanganPengembangan = null;
            model.BeritaAcaraPerpanjanganPengoperasian = null;            
            model.BeritaAcaraPenyesuaian = null;
            model.Pembangunan = null;
            model.Pengembangan = null;
            model.Pengoperasian = null;
            model.PerpanjanganPembangunan = null;
            model.PerpanjanganPengembangan = null;
            model.PerpanjanganPengoperasian = null;
            model.Penyesuaian = null;

            foreach (var tersusDock in model.TersusDocks)
            {
                tersusDock.Id = 0;
                tersusDock.Tersus = null;
                tersusDock.FkTersusId = 0;
                tersusDock.FkDockId = 0;

                var dock = tersusDock.Dock;
                dock.Id = 0;
                dock.Type = null;

                foreach (var dockCoordinate in tersusDock.Dock.DockCoordinates)
                {
                    dockCoordinate.Id = 0;
                    dockCoordinate.Dock = null;
                    dockCoordinate.FkDockId = 0;
                }

                foreach (var dockInfo in tersusDock.Dock.Infos)
                {
                    dockInfo.Id = 0;
                    dockInfo.Dock = null;
                    dockInfo.FkDockId = 0;
                }
            }

            foreach (var tersusKbli in model.TersusKblis)
            {
                tersusKbli.Id = 0;
                tersusKbli.Tersus = null;
                tersusKbli.Kbli = null;
                tersusKbli.FkTersusId = 0;
            }

            foreach (var landWorkArea in model.LandWorkAreas)
            {
                landWorkArea.Id = 0;
                landWorkArea.Tersus = null;
                landWorkArea.FkTersusId = 0;
            }

            foreach (var waterWorkArea in model.WaterWorkAreas)
            {
                waterWorkArea.Id = 0;
                waterWorkArea.Tersus = null;
                waterWorkArea.FkTersusId = 0;
            }

            foreach (var portInterestArea in model.PortInterestAreas)
            {
                portInterestArea.Id = 0;
                portInterestArea.Tersus = null;
                portInterestArea.FkTersusId = 0;
            }

            foreach (var breakWaterCoordinate in model.BreakWaterCoordinates)
            {
                breakWaterCoordinate.Id = 0;
                breakWaterCoordinate.Tersus = null;
                breakWaterCoordinate.FkTersusId = 0;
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

            dbContext.Add(model);
            await dbContext.SaveChangesAsync();

            return model.Id;
        }

        [NonAction]
        [NotGenerated]
        public async Task<long> UpdateAsync(Tersus model, bool validateDocuments = true, bool isSubmitted = false)
        {
            if (!isSubmitted)
            {
                var validator = new CreateTersusValidator(validateDocuments);
                await validator.ValidateAndThrowAsync(model);
            }
            else
            {
                var validator = new UpdateTersusValidator(true, validateDocuments);
                await validator.ValidateAndThrowAsync(model);
            }

            var tersus = await dbContext.Set<Tersus>()
                .Include(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
                .Include(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
                .Include(e => e.Documents)
                .Include(e => e.TersusKblis)
                .Include(e => e.LandWorkAreas)
                .Include(e => e.WaterWorkAreas)
                .Include(e => e.PortInterestAreas)
                .Include(e => e.BreakWaterCoordinates)
                .Where(e => e.Id == model.Id)
                .AsSplitQuery()
                .FirstAsync();

            tersus.PoolSize = model.PoolSize;
            tersus.PoolDepth = model.PoolDepth;
            tersus.ChannelLength = model.ChannelLength;
            tersus.ChannelWidth = model.ChannelWidth;
            tersus.ChannelDepth = model.ChannelDepth;
            tersus.BreakWaterSize = model.BreakWaterSize;
            tersus.BreakWaterConstruction = model.BreakWaterConstruction;
            tersus.OtherTechnicalData = model.OtherTechnicalData;

            tersus.DistanceToPort = model.DistanceToPort;
            tersus.WestBorder = model.WestBorder;
            tersus.EastBorder = model.EastBorder;
            tersus.NorthBorder = model.NorthBorder;
            tersus.SouthBorder = model.SouthBorder;

            tersus.NearestSimilarCommodityTersusCompany = model.NearestSimilarCommodityTersusCompany;
            tersus.NearestSimilarCommodityTersusDistance = model.NearestSimilarCommodityTersusDistance;
            tersus.NearestPublicInterestTersusCompany = model.NearestPublicInterestTersusCompany;
            tersus.NearestPublicInterestTersusDistance = model.NearestPublicInterestTersusDistance;

            tersus.Facilities = model.Facilities;
            tersus.SbnpFacilities = model.SbnpFacilities;

            tersus.Address = model.Address;
            tersus.ProjectAddress = model.ProjectAddress;
            tersus.DistanceFromProject = model.DistanceFromProject;
            tersus.FkRegionId = model.FkRegionId;
            tersus.FkProjectRegionId = model.FkProjectRegionId;

            tersus.FkPortId = model.FkPortId;
            tersus.FkTerminalId = model.FkTerminalId;
            tersus.FkPortAuthorityId = model.FkPortAuthorityId;
            tersus.FkNavigationDistrictId = model.FkNavigationDistrictId;

            // CLEANUP
            foreach (var tersusDock in tersus.TersusDocks)
            {
                dbContext.RemoveRange(tersusDock.Dock.DockCoordinates);
                dbContext.RemoveRange(tersusDock.Dock.Infos);
                dbContext.Remove(tersusDock.Dock);
            }

            dbContext.RemoveRange(tersus.TersusDocks);
            dbContext.RemoveRange(tersus.TersusKblis);
            dbContext.RemoveRange(tersus.Documents);
            dbContext.RemoveRange(tersus.LandWorkAreas);
            dbContext.RemoveRange(tersus.WaterWorkAreas);
            dbContext.RemoveRange(tersus.PortInterestAreas);
            dbContext.RemoveRange(tersus.BreakWaterCoordinates);

            foreach (var tersusDock in model.TersusDocks)
            {
                tersusDock.Id = 0;
                tersusDock.Tersus = null;
                tersusDock.FkTersusId = tersus.Id;
                tersusDock.FkDockId = 0;

                var dock = tersusDock.Dock;
                dock.Id = 0;
                dock.Type = null;

                foreach (var dockCoordinate in tersusDock.Dock.DockCoordinates)
                {
                    dockCoordinate.Id = 0;
                    dockCoordinate.Dock = null;
                    dockCoordinate.FkDockId = 0;
                }

                foreach (var dockInfo in tersusDock.Dock.Infos)
                {
                    dockInfo.Id = 0;
                    dockInfo.Dock = null;
                    dockInfo.FkDockId = 0;
                }
            }

            tersus.TersusDocks.AddRange(model.TersusDocks);

            foreach (var tersusKbli in model.TersusKblis)
            {
                tersusKbli.Id = 0;
                tersusKbli.Tersus = null;
                tersusKbli.Kbli = null;
                tersusKbli.FkTersusId = tersus.Id;
            }

            tersus.TersusKblis.AddRange(model.TersusKblis);

            foreach (var landWorkArea in model.LandWorkAreas)
            {
                landWorkArea.Id = 0;
                landWorkArea.Tersus = null;
                landWorkArea.FkTersusId = tersus.Id;
            }

            tersus.LandWorkAreas.AddRange(model.LandWorkAreas);

            foreach (var waterWorkArea in model.WaterWorkAreas)
            {
                waterWorkArea.Id = 0;
                waterWorkArea.Tersus = null;
                waterWorkArea.FkTersusId = tersus.Id;
            }

            tersus.WaterWorkAreas.AddRange(model.WaterWorkAreas);

            foreach (var portInterestArea in model.PortInterestAreas)
            {
                portInterestArea.Id = 0;
                portInterestArea.Tersus = null;
                portInterestArea.FkTersusId = tersus.Id;
            }

            tersus.PortInterestAreas.AddRange(model.PortInterestAreas);

            foreach (var breakWaterCoordinate in model.BreakWaterCoordinates)
            {
                breakWaterCoordinate.Id = 0;
                breakWaterCoordinate.Tersus = null;
                breakWaterCoordinate.FkTersusId = tersus.Id;
            }

            tersus.BreakWaterCoordinates.AddRange(model.BreakWaterCoordinates);

            foreach (var document in model.Documents)
            {
                document.Id = 0;
                document.Date = DateHelper.GetUtcToday(document.Date);
                document.ExpiredDate = DateHelper.GetUtcToday(document.ExpiredDate);
                document.Entity = null;
                document.FkEntityId = tersus.Id;
                document.Upload = null;
            }

            tersus.Documents.AddRange(model.Documents);

            dbContext.Update(tersus);
            await dbContext.SaveChangesAsync();
            return tersus.Id;
        }

        [NonAction]
        [NotGenerated]
        public async Task<long> UpdateDocumentsAsync(Tersus model)
        {
            var validator = new UpdateTersusValidator(false, true);
            await validator.ValidateAndThrowAsync(model);

            var tersus = await dbContext.Set<Tersus>()
                .Include(e => e.Documents)
                .FirstAsync(e => e.Id == model.Id);

            dbContext.RemoveRange(tersus.Documents);

            foreach (var document in model.Documents)
            {
                document.Id = 0;
                document.Date = DateHelper.GetUtcToday(document.Date);
                document.ExpiredDate = DateHelper.GetUtcToday(document.ExpiredDate);
                document.Entity = null;
                document.FkEntityId = tersus.Id;
                document.Upload = null;
            }

            tersus.Documents.AddRange(model.Documents);
            await dbContext.SaveChangesAsync();
            return tersus.Id;
        }

        [NonAction]
        [NotGenerated]
        public async Task<long> RemoveAsync(long id)
        {
            var tersus = await dbContext.Set<Tersus>()
                .Include(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
                .Include(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
                .Include(e => e.TersusKblis)
                .Include(e => e.LandWorkAreas)
                .Include(e => e.WaterWorkAreas)
                .Include(e => e.PortInterestAreas)
                .Include(e => e.BreakWaterCoordinates)
                .Include(e => e.Documents)
                .AsSplitQuery()
                .FirstAsync(e => e.Id == id);

            foreach (var tersusDock in tersus.TersusDocks)
            {
                dbContext.RemoveRange(tersusDock.Dock.DockCoordinates);
                dbContext.RemoveRange(tersusDock.Dock.Infos);
                dbContext.Remove(tersusDock.Dock);                
            }

            dbContext.RemoveRange(tersus.TersusDocks);
            dbContext.RemoveRange(tersus.TersusKblis);
            dbContext.RemoveRange(tersus.LandWorkAreas);
            dbContext.RemoveRange(tersus.WaterWorkAreas);
            dbContext.RemoveRange(tersus.PortInterestAreas);
            dbContext.RemoveRange(tersus.BreakWaterCoordinates);
            dbContext.RemoveRange(tersus.Documents);
            dbContext.Remove(tersus);

            return id;
        }

        [NonAction]
        [NotGenerated]
        public async Task<long> RejectAsync(long id)
        {
            var tersus = await dbContext.Set<Tersus>().FirstAsync(e => e.Id == id);
            tersus.Status = TersusStatus.Rejected;
            tersus.InvalidatedDate = DateTime.UtcNow;
            dbContext.Update(tersus);
            return tersus.Id;
        }

        [NonAction]
        [NotGenerated]
        public async Task<Tersus> FinalizeAsync(long id)
        {
            var tersus = await dbContext.Set<Tersus>()
                .FirstAsync(e => e.Id == id);
            tersus.Status = TersusStatus.Final;
            dbContext.Update(tersus);
            return tersus;
        }

        [NonAction]
        [NotGenerated]
        public async Task<Tersus> InvalidateAsync(long id)
        {
            var tersus = await dbContext.Set<Tersus>()
                .FirstAsync(e => e.Id == id);
            tersus.InvalidatedDate = DateTime.UtcNow;
            dbContext.Update(tersus);
            return tersus;
        }

        protected override Task<IQueryable<Tersus>> ApplyQueryAsync(IQueryable<Tersus> query)
        {
            var queryType = GetQueryString<string>("queryType");
            if (queryType == "noCoord")
                query = ApplyCompleteQueryWithoutCoordinate(query);
            else if (queryType == "full")
                query = ApplyCompleteQuery(query);

            query = ApplyRoleFilter(query);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }

        protected IQueryable<Tersus> ApplyRoleFilter(IQueryable<Tersus> query)
        {
            var nib = userResolverService.GetNib();
            if (!string.IsNullOrWhiteSpace(nib))
                query = query.Where(e => e.FkOwnerId == nib);

            var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
            var isPortAuthorityHead = userResolverService.IsPortAuthorityHead();
            var isNavigationDistrictHead = userResolverService.IsNavigationDistrictHead();

            if (isPortAuthorityHead)
                query = query.Where(e => e.PortAuthority.Code == satuanKerjaCode);
            else if (isNavigationDistrictHead)
                query = query.Where(e => e.NavigationDistrict.Code == satuanKerjaCode);

            return query;
        }

        [NonAction]
        [NotGenerated]
        public IQueryable<Tersus> ApplyCompleteQuery(IQueryable<Tersus> query)
        {
            query = query
                .Include(e => e.Port)
                .Include(e => e.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
                .Include(e => e.Terminal)
                .Include(e => e.PortAuthority)
                .Include(e => e.NavigationDistrict)
                .Include(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
                .Include(e => e.ProjectRegion).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
                .Include(e => e.Documents).ThenInclude(e => e.Upload)
                .Include(e => e.TersusDocks)
                .Include(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
                .Include(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
                .Include(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Type)
                .Include(e => e.TersusKblis).ThenInclude(e => e.Kbli)
                .Include(e => e.LandWorkAreas)
                .Include(e => e.WaterWorkAreas)
                .Include(e => e.PortInterestAreas)
                .Include(e => e.BreakWaterCoordinates)
                .Include(e => e.Pembangunan)
                .Include(e => e.Pengoperasian)
                .Include(e => e.Pengembangan)
                .Include(e => e.PerpanjanganPengoperasian)
                .Include(e => e.Penyesuaian);

            query = query.AsSplitQuery();

            return query;
        }

        protected IQueryable<Tersus> ApplyCompleteQueryWithoutCoordinate(IQueryable<Tersus> query)
        {
            query = query
                .Include(e => e.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
                .Include(e => e.PortAuthority)
                .Include(e => e.NavigationDistrict)
                .Include(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
                .Include(e => e.ProjectRegion).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
                .Include(e => e.Documents).ThenInclude(e => e.Upload);

            return query;
        }
    }
}

