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
using Model.Layanan.TUKS.Base;
using Model.Layanan.TUKS.Pembangunan;
using Model.Layanan.TUKS.Pengembangan;
using Model.Layanan.TUKS.Pengoperasian;
using Model.Layanan.TUKS.Penyesuaian;
using Model.Layanan.TUKS.PerpanjanganPembangunan;
using Model.Layanan.TUKS.PerpanjanganPengembangan;
using Model.Layanan.TUKS.PerpanjanganPengoperasian;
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
    [Route("api/v1/tuks")]
    [Authorize(Policy = "Bearer")]
    public class TuksController : CrudControllerAsync<Tuks, long>
    {
        private readonly ILogger<TuksController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly SehatiUploadController uploadController;
        private readonly UserResolverService userResolverService;
        private readonly string uploadPath = "Assets/Tuks/Public";

        public TuksController(
            SehatiDbContext dbContext,
            ILogger<TuksController> logger,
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
        public override Task<IList<Tuks>> GetAllAsync()
        {
            return base.GetAllAsync();
        }       

        [Authorize(Policy = SehatiPrivilege.ReadTuks)]
        public override Task<Tuks> GetAsync(long id)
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

            var query = (IQueryable<Tuks>)dbContext.Set<Tuks>();
            query = query
                .Include(e => e.Pembangunan).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
                .Include(e => e.Pengembangan).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
                .Include(e => e.Pengoperasian).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
                .Include(e => e.PerpanjanganPengoperasian).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
                .Include(e => e.PerpanjanganPembangunan).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
                .Include(e => e.PerpanjanganPengembangan).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
                .Include(e => e.Penyesuaian).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload);

            query = query.Where(e => e.Id == id);

            var tuks = await query.FirstAsync();
            ILayananDocument document;

            if (tuks.Pembangunan != null)
                document = tuks.Pembangunan.Documents.FirstOrDefault(e => e.Type == PembangunanTuksDocumentType.SuratIjin);
            else if (tuks.Pengembangan != null)
                document = tuks.Pengembangan.Documents.FirstOrDefault(e => e.Type == PengembanganTuksDocumentType.SuratIjin);
            else if (tuks.Pengoperasian != null)
                document = tuks.Pengoperasian.Documents.FirstOrDefault(e => e.Type == PengoperasianTuksDocumentType.SuratIjin);
            else if (tuks.PerpanjanganPengoperasian != null)
                document = tuks.PerpanjanganPengoperasian.Documents.FirstOrDefault(e => e.Type == PerpanjanganPengoperasianTuksDocumentType.SuratIjin);
            else if (tuks.PerpanjanganPembangunan != null)
                document = tuks.PerpanjanganPembangunan.Documents.FirstOrDefault(e => e.Type == PerpanjanganPembangunanTuksDocumentType.SuratIjin);
            else if (tuks.PerpanjanganPengembangan != null)
                document = tuks.PerpanjanganPengembangan.Documents.FirstOrDefault(e => e.Type == PerpanjanganPengembanganTuksDocumentType.SuratIjin);
            else if (tuks.Penyesuaian != null)
                document = tuks.Penyesuaian.Documents.FirstOrDefault(e => e.Type == PenyesuaianTuksDocumentType.SuratIjin);
            else
                throw new BadRequestException();

            return document;
        }

        // FEASIBLE Tuks FOR BERITA ACARA EXCEPT PEMBANGUNAN
        [HttpGet("feasible/layanan/{layananType}")]
        [Authorize(Policy = SehatiRole.Company)]
        public async Task<IList<Tuks>> GetAllFeasibleAsync(LayananType layananType)
        {
            var isAdmin = userResolverService.IsAdministrator();
            var nib = userResolverService.GetNib();

            var query = (IQueryable<Tuks>)dbContext.Set<Tuks>();
            query = query               
                .Include(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

            query = query
                .Where(e => e.InvalidatedDate == null)
                .Where(e => e.Status == TuksStatus.Final);

            var predicate = PredicateBuilder.New<Tuks>(false);

            if (layananType == LayananType.BaPengembanganTuks)
            {
                predicate = predicate.Or(e => e.LayananType == LayananType.PengoperasianTuks);
                predicate = predicate.Or(e => e.LayananType == LayananType.PerpanjanganPengoperasianTuks);
                predicate = predicate.Or(e => e.LayananType == LayananType.PenyesuaianTuks);
            }
            else if (layananType == LayananType.BaPengoperasianTuks)
            {
                predicate = predicate.Or(e => e.LayananType == LayananType.PembangunanTuks);
                predicate = predicate.Or(e => e.LayananType == LayananType.PengembanganTuks);
                predicate = predicate.Or(e => e.LayananType == LayananType.PerpanjanganPembangunanTuks);
                predicate = predicate.Or(e => e.LayananType == LayananType.PerpanjanganPengembanganTuks);
            }
            else if (layananType == LayananType.BaPerpanjanganPembangunanTuks)
            {
                predicate = predicate.Or(e => e.LayananType == LayananType.PembangunanTuks);
                predicate = predicate.Or(e => e.LayananType == LayananType.PerpanjanganPembangunanTuks);
            }
            else if (layananType == LayananType.BaPerpanjanganPengembanganTuks)
            {
                predicate = predicate.Or(e => e.LayananType == LayananType.PengembanganTuks);
                predicate = predicate.Or(e => e.LayananType == LayananType.PerpanjanganPengembanganTuks);
            }
            else if (layananType == LayananType.BaPerpanjanganPengoperasianTuks)
            {
                predicate = predicate.Or(e => e.LayananType == LayananType.PengoperasianTuks);
                predicate = predicate.Or(e => e.LayananType == LayananType.PerpanjanganPengoperasianTuks);
                predicate = predicate.Or(e => e.LayananType == LayananType.PenyesuaianTuks);
            }
            else if (layananType == LayananType.BaPenyesuaianTuks)
            {
                predicate = predicate.Or(e => e.LayananType == LayananType.PengoperasianTuks);
                predicate = predicate.Or(e => e.LayananType == LayananType.PerpanjanganPengoperasianTuks);
                predicate = predicate.Or(e => e.LayananType == LayananType.PenyesuaianTuks);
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
        public async Task<Tuks> GetByTokenAsync(string token)
        {
            var nib = userResolverService.GetNib();
            var tuksId = await dbContext.Set<PemindahanTuks>()
                .AsNoTracking()
                .Where(e => e.FkCompanyId == nib && e.Token == token)                
                .Select(e => e.FkTuksId)                
                .FirstAsync();

            var query = dbContext.Set<Tuks>().Where(e => e.Id == tuksId);
            query = ApplyCompleteQuery(query);
            var tuks = await query.FirstOrDefaultAsync();

            return tuks;

        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override async Task<long> PostAsync([FromBody] Tuks model)
        {
            return await CreateAsync(model, true);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override async Task<long> PutAsync([FromBody] Tuks model)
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
        public async Task<long> CreateAsync(Tuks model, bool newKey = false, bool validateDocuments = true, bool isSubmitted = false)
        {
            if (!isSubmitted)
            {
                var validator = new CreateTuksValidator(validateDocuments);
                await validator.ValidateAndThrowAsync(model);                
            }
            else
            {
                var validator = new UpdateTuksValidator(true, validateDocuments);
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

            foreach (var tuksDock in model.TuksDocks)
            {
                tuksDock.Id = 0;
                tuksDock.Tuks = null;
                tuksDock.FkTuksId = 0;
                tuksDock.FkDockId = 0;

                var dock = tuksDock.Dock;
                dock.Id = 0;
                dock.Type = null;

                foreach (var dockCoordinate in tuksDock.Dock.DockCoordinates)
                {
                    dockCoordinate.Id = 0;
                    dockCoordinate.Dock = null;
                    dockCoordinate.FkDockId = 0;
                }

                foreach (var dockInfo in tuksDock.Dock.Infos)
                {
                    dockInfo.Id = 0;
                    dockInfo.Dock = null;
                    dockInfo.FkDockId = 0;
                }
            }

            foreach (var tuksKbli in model.TuksKblis)
            {
                tuksKbli.Id = 0;
                tuksKbli.Tuks = null;
                tuksKbli.Kbli = null;
                tuksKbli.FkTuksId = 0;
            }

            foreach (var breakWaterCoordinate in model.BreakWaterCoordinates)
            {
                breakWaterCoordinate.Id = 0;
                breakWaterCoordinate.Tuks = null;
                breakWaterCoordinate.FkTuksId = 0;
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
        public async Task<long> UpdateAsync(Tuks model, bool validateDocuments = true, bool isSubmitted = false)
        {
            if (!isSubmitted)
            {
                var validator = new CreateTuksValidator(validateDocuments);
                await validator.ValidateAndThrowAsync(model);
            }
            else
            {
                var validator = new UpdateTuksValidator(true, validateDocuments);
                await validator.ValidateAndThrowAsync(model);
            }

            var tuks = await dbContext.Set<Tuks>()
                .Include(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
                .Include(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
                .Include(e => e.Documents)
                .Include(e => e.TuksKblis)
                .Include(e => e.BreakWaterCoordinates)
                .Where(e => e.Id == model.Id)
                .AsSplitQuery()
                .FirstAsync();

            tuks.PoolSize = model.PoolSize;
            tuks.PoolDepth = model.PoolDepth;
            tuks.ChannelLength = model.ChannelLength;
            tuks.ChannelWidth = model.ChannelWidth;
            tuks.ChannelDepth = model.ChannelDepth;
            tuks.BreakWaterSize = model.BreakWaterSize;
            tuks.BreakWaterConstruction = model.BreakWaterConstruction;
            tuks.OtherTechnicalData = model.OtherTechnicalData;

            tuks.DistanceToPort = model.DistanceToPort;
            tuks.WestBorder = model.WestBorder;
            tuks.EastBorder = model.EastBorder;
            tuks.NorthBorder = model.NorthBorder;
            tuks.SouthBorder = model.SouthBorder;

            tuks.NearestSimilarCommodityTuksCompany = model.NearestSimilarCommodityTuksCompany;
            tuks.NearestSimilarCommodityTuksDistance = model.NearestSimilarCommodityTuksDistance;
            tuks.NearestPublicInterestTuksCompany = model.NearestPublicInterestTuksCompany;
            tuks.NearestPublicInterestTuksDistance = model.NearestPublicInterestTuksDistance;

            tuks.Facilities = model.Facilities;
            tuks.SbnpFacilities = model.SbnpFacilities;

            tuks.Address = model.Address;
            tuks.ProjectAddress = model.ProjectAddress;
            tuks.DistanceFromProject = model.DistanceFromProject;
            tuks.FkRegionId = model.FkRegionId;
            tuks.FkProjectRegionId = model.FkProjectRegionId;

            tuks.FkPortId = model.FkPortId;
            tuks.FkTerminalId = model.FkTerminalId;
            tuks.FkPortAuthorityId = model.FkPortAuthorityId;
            tuks.FkNavigationDistrictId = model.FkNavigationDistrictId;

            // CLEANUP
            foreach (var tuksDock in tuks.TuksDocks)
            {
                dbContext.RemoveRange(tuksDock.Dock.DockCoordinates);
                dbContext.RemoveRange(tuksDock.Dock.Infos);
                dbContext.Remove(tuksDock.Dock);
            }

            dbContext.RemoveRange(tuks.TuksDocks);
            dbContext.RemoveRange(tuks.TuksKblis);
            dbContext.RemoveRange(tuks.Documents);
            dbContext.RemoveRange(tuks.BreakWaterCoordinates);

            foreach (var tuksDock in model.TuksDocks)
            {
                tuksDock.Id = 0;
                tuksDock.Tuks = null;
                tuksDock.FkTuksId = tuks.Id;
                tuksDock.FkDockId = 0;

                var dock = tuksDock.Dock;
                dock.Id = 0;
                dock.Type = null;

                foreach (var dockCoordinate in tuksDock.Dock.DockCoordinates)
                {
                    dockCoordinate.Id = 0;
                    dockCoordinate.Dock = null;
                    dockCoordinate.FkDockId = 0;
                }

                foreach (var dockInfo in tuksDock.Dock.Infos)
                {
                    dockInfo.Id = 0;
                    dockInfo.Dock = null;
                    dockInfo.FkDockId = 0;
                }
            }

            tuks.TuksDocks.AddRange(model.TuksDocks);

            foreach (var tuksKbli in model.TuksKblis)
            {
                tuksKbli.Id = 0;
                tuksKbli.Tuks = null;
                tuksKbli.Kbli = null;
                tuksKbli.FkTuksId = tuks.Id;
            }

            tuks.TuksKblis.AddRange(model.TuksKblis);

            foreach (var breakWaterCoordinate in model.BreakWaterCoordinates)
            {
                breakWaterCoordinate.Id = 0;
                breakWaterCoordinate.Tuks = null;
                breakWaterCoordinate.FkTuksId = tuks.Id;
            }

            tuks.BreakWaterCoordinates.AddRange(model.BreakWaterCoordinates);

            foreach (var document in model.Documents)
            {
                document.Id = 0;
                document.Date = DateHelper.GetUtcToday(document.Date);
                document.ExpiredDate = DateHelper.GetUtcToday(document.ExpiredDate);
                document.Entity = null;
                document.FkEntityId = tuks.Id;
                document.Upload = null;
            }

            tuks.Documents.AddRange(model.Documents);

            dbContext.Update(tuks);
            await dbContext.SaveChangesAsync();

            return tuks.Id;
        }

        [NonAction]
        [NotGenerated]
        public async Task<long> UpdateDocumentsAsync(Tuks model)
        {
            var validator = new UpdateTuksValidator(false, true);
            await validator.ValidateAndThrowAsync(model);

            var tuks = await dbContext.Set<Tuks>()
                .Include(e => e.Documents)
                .FirstAsync(e => e.Id == model.Id);

            dbContext.RemoveRange(tuks.Documents);

            foreach (var document in model.Documents)
            {
                document.Id = 0;
                document.Date = DateHelper.GetUtcToday(document.Date);
                document.ExpiredDate = DateHelper.GetUtcToday(document.ExpiredDate);
                document.Entity = null;
                document.FkEntityId = tuks.Id;
                document.Upload = null;
            }

            tuks.Documents.AddRange(model.Documents);

            dbContext.Update(tuks);
            await dbContext.SaveChangesAsync();

            return tuks.Id;
        }

        [NonAction]
        [NotGenerated]
        public async Task<long> RemoveAsync(long id)
        {
            var tuks = await dbContext.Set<Tuks>()
                .Include(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
                .Include(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
                .Include(e => e.TuksKblis)
                .Include(e => e.BreakWaterCoordinates)
                .Include(e => e.Documents)
                .AsSplitQuery()
                .FirstAsync(e => e.Id == id);

            foreach (var tuksDock in tuks.TuksDocks)
            {
                dbContext.RemoveRange(tuksDock.Dock.DockCoordinates);
                dbContext.RemoveRange(tuksDock.Dock.Infos);
                dbContext.Remove(tuksDock.Dock);                
            }

            dbContext.RemoveRange(tuks.TuksDocks);
            dbContext.RemoveRange(tuks.TuksKblis);
            dbContext.RemoveRange(tuks.BreakWaterCoordinates);
            dbContext.RemoveRange(tuks.Documents);
            dbContext.Remove(tuks);

            return id;
        }

        [NonAction]
        [NotGenerated]
        public async Task<long> RejectAsync(long id)
        {
            var tuks = await dbContext.Set<Tuks>().FirstAsync(e => e.Id == id);
            tuks.Status = TuksStatus.Rejected;
            tuks.InvalidatedDate = DateTime.UtcNow;
            dbContext.Update(tuks);
            return tuks.Id;
        }

        [NonAction]
        [NotGenerated]
        public async Task<Tuks> FinalizeAsync(long id)
        {
            var tuks = await dbContext.Set<Tuks>()
                .FirstAsync(e => e.Id == id);
            tuks.Status = TuksStatus.Final;
            dbContext.Update(tuks);
            return tuks;
        }

        [NonAction]
        [NotGenerated]
        public async Task<Tuks> InvalidateAsync(long id)
        {
            var tuks = await dbContext.Set<Tuks>()
                .FirstAsync(e => e.Id == id);
            tuks.InvalidatedDate = DateTime.UtcNow;
            dbContext.Update(tuks);
            return tuks;
        }

        protected override Task<IQueryable<Tuks>> ApplyQueryAsync(IQueryable<Tuks> query)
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

        protected IQueryable<Tuks> ApplyRoleFilter(IQueryable<Tuks> query)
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

            // TODO: FILTER EVALUATOR?

            return query;
        }

        [NonAction]
        [NotGenerated]
        public IQueryable<Tuks> ApplyCompleteQuery(IQueryable<Tuks> query)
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
                .Include(e => e.TuksDocks)
                .Include(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
                .Include(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
                .Include(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Type)
                .Include(e => e.TuksKblis).ThenInclude(e => e.Kbli)
                .Include(e => e.BreakWaterCoordinates)
                .Include(e => e.Pembangunan)
                .Include(e => e.Pengoperasian)
                .Include(e => e.Pengembangan)
                .Include(e => e.PerpanjanganPengoperasian)
                .Include(e => e.Penyesuaian);

            query = query.AsSplitQuery();

            return query;
        }

        protected IQueryable<Tuks> ApplyCompleteQueryWithoutCoordinate(IQueryable<Tuks> query)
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

