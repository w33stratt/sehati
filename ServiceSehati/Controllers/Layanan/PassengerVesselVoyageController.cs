using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using Model;
using Model.Common;
using Model.Constant;
using ServiceSehati.Data;
using ServiceSehati.Helpers;
using ServiceSehati.Services;
using ServiceSehati.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/passenger-vessel-voyage")]
    [Authorize(Policy = "Bearer")]
    public class PassengerVesselVoyageController : CrudControllerAsync<PassengerVesselVoyage, long>
    {
        private readonly ILogger<PassengerVesselVoyageController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly UserResolverService userResolverService;
        private readonly IOssService externalOssService;

        public PassengerVesselVoyageController(
            SehatiDbContext dbContext,
            ILogger<PassengerVesselVoyageController> logger,
            IAuthorizationService authorizationService,
            IOssService externalOssService,
            UserResolverService userResolverService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.userResolverService = userResolverService;
            this.externalOssService = externalOssService;
        }

        [AllowAnonymous] // TODO: FIX AFTER NATARU!!!
        public override Task<IList<PassengerVesselVoyage>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        //[Authorize(Policy = SehatiPrivilege.ReadPassengerVesselVoyage)]
        [AllowAnonymous] // TODO: FIX AFTER NATARU!!!
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        //[Authorize(Policy = SehatiPrivilege.ReadPassengerVesselVoyage)]
        [AllowAnonymous] // TODO: FIX AFTER NATARU!!!
        public override Task<PassengerVesselVoyage> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiPrivilege.ReadPassengerVesselVoyage)]
        public override async Task<long> PostAsync([FromBody] PassengerVesselVoyage model)
        {
            var resultId = await CreateAsync(model);
            return resultId;
        }


        [Authorize(Policy = SehatiPrivilege.ReadPassengerVesselVoyage)]
        private async Task<long> CreateAsync(PassengerVesselVoyage model)
        {
            using var transaction = await dbContext.Database.BeginTransactionAsync();
            try
            {
                var data = new PassengerVesselVoyage();
                data.VesselName = model.VesselName;
                data.VesselCallSign = model.VesselCallSign;
                data.RouteNumber = model.RouteNumber;
                data.VesselGrossTonnage = model.VesselGrossTonnage;
                data.VesselPassengerCapacity = model.VesselPassengerCapacity;
                data.EstimatedArrivalDate = model.EstimatedArrivalDate;
                data.EstimatedDepartureDate = model.EstimatedDepartureDate;
                data.FkOwnerId = model.FkOwnerId;
                data.FkPortOfOriginId = model.FkPortOfOriginId;
                data.FkPortOfDestinationId = model.FkPortOfDestinationId;
                data.RouteType = model.RouteType;

                data.Transits = new List<PassengerVesselVoyageTransit>();
                foreach (var transit in model.Transits)
                {
                    transit.Id = 0;
                    transit.Voyage = null;
                    transit.Port = null;
                    transit.FkVoyageId = data.Id;
                }
                data.Transits.AddRange(model.Transits);

                dbContext.Add(data);
                await dbContext.SaveChangesAsync();
                await transaction.CommitAsync();
                return data.Id;
            }
            catch (Exception)
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        [Authorize(Policy = SehatiPrivilege.ReadPassengerVesselVoyage)]
        public override async Task<long> PutAsync([FromBody] PassengerVesselVoyage model)
        {
            var data = await dbContext.Set<PassengerVesselVoyage>()
                .Include(e => e.Transits)
                .Where(e => e.Id == model.Id)
                .FirstAsync();

            var voyageId = await UpdateAsync(data, model);
            return voyageId;
        }

        [Authorize(Policy = SehatiPrivilege.ReadPassengerVesselVoyage)]
        private async Task<long> UpdateAsync(PassengerVesselVoyage data, PassengerVesselVoyage model)
        {
            using var transaction = await dbContext.Database.BeginTransactionAsync();
            try
            {
                data.VesselName = model.VesselName;
                data.VesselCallSign = model.VesselCallSign;
                data.VesselGrossTonnage = model.VesselGrossTonnage;
                data.VesselPassengerCapacity = model.VesselPassengerCapacity;
                data.VesselCallSign = model.VesselCallSign;
                data.RouteNumber = model.RouteNumber;
                data.EstimatedArrivalDate = model.EstimatedArrivalDate;
                data.EstimatedDepartureDate = model.EstimatedDepartureDate;
                data.FkOwnerId = model.FkOwnerId;
                data.FkPortOfOriginId = model.FkPortOfOriginId;
                data.FkPortOfDestinationId = model.FkPortOfDestinationId;
                data.RouteType = model.RouteType;

                // REMOVE NAVIGATION PROPERTIES
                data.PortOfDestination = null;
                data.PortOfOrigin = null;
                data.Owner = null;

                // REMOVE TRANSITS AND ADD
                dbContext.RemoveRange(data.Transits);
                foreach (var transit in model.Transits)
                {
                    transit.Id = 0;
                    transit.Voyage = null;
                    transit.Port = null;
                    transit.FkVoyageId = data.Id;
                }
                data.Transits.AddRange(model.Transits);

                dbContext.Update(data);
                await dbContext.SaveChangesAsync();
                await transaction.CommitAsync();
                return data.Id;
            }
            catch (Exception)
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        [Authorize(Policy = SehatiPrivilege.ReadPassengerVesselVoyage)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }     

        [HttpPost("import")]
        [Authorize(Policy = SehatiPrivilege.ReadPassengerVesselVoyage)]
        public async Task<IActionResult> Import([FromBody] List<PassengerVesselVoyage> model)
        {
            if (model == null || !model.Any())
            {
                throw new BadRequestException("Import: Data tidak ditemukan");
            }

            bool isCompany = userResolverService.GetRoles().Contains(SehatiRole.Company);
            var nib = isCompany ? userResolverService.GetNib() : string.Empty;

            int skipFirstRow = 2;
            int currentRowOffset = skipFirstRow + 1;

            var listCompany = dbContext.Set<Company>().ToDictionary(x => x.Nib);
            var listPort = dbContext.Set<Port>().ToDictionary(x => x.Id);

            using var transaction = await dbContext.Database.BeginTransactionAsync();

            try
            {
                //Get existing voyages
                var existingVoyages = (await dbContext.Set<PassengerVesselVoyage>()
                .Select(v => new
                {
                    v.VesselName,
                    v.VesselCallSign,
                    v.RouteNumber,
                    v.EstimatedArrivalDate,
                    v.EstimatedDepartureDate,
                    v.FkPortOfOriginId,
                    v.FkPortOfDestinationId
                })
                .ToListAsync())
                .ToHashSet();

                // Filter out existing voyages
                model = model.Where(voyage =>
                        !existingVoyages.Contains(new
                        {
                            voyage.VesselName,
                            voyage.VesselCallSign,
                            voyage.RouteNumber,
                            voyage.EstimatedArrivalDate,
                            voyage.EstimatedDepartureDate,
                            FkPortOfOriginId = voyage.FkPortOfOriginId?.ToUpper(),
                            FkPortOfDestinationId = voyage.FkPortOfDestinationId?.ToUpper()
                        })).ToList();

                // Remove duplicates
                model = model
                    .GroupBy(voyage => new
                    {
                        voyage.VesselName,
                        voyage.VesselCallSign,
                        voyage.RouteNumber,
                        voyage.EstimatedArrivalDate,
                        voyage.EstimatedDepartureDate,
                        voyage.FkPortOfOriginId,
                        voyage.FkPortOfDestinationId
                    })
                    .Select(group => group.First())
                    .ToList();

                foreach (var (voyage, index) in model.Select((value, index) => (value, index)))
                {
                    int currentRow = index + currentRowOffset;

                    // Assign company NIB if user belongs to a company
                    voyage.FkOwnerId = isCompany ? nib : voyage.FkOwnerId;

                    //Check company if existing, if not create new from oss data
                    if (!listCompany.ContainsKey(voyage.FkOwnerId))
                    {
                        var inquiryResponse = await externalOssService.InquiryNibAsync(voyage.FkOwnerId);
                        if (inquiryResponse.Code != 200)
                            throw new BadRequestException($"Import row[{currentRow}]: Perusahaan tidak ditemukan");

                        var nibData = inquiryResponse.Data;
                        var regionId = LayananHelper.DeserializeOssRegionId(nibData.RegionId);

                        if (!await dbContext.Set<Region>().AnyAsync(e => e.Id == regionId))
                            throw new BadRequestException($"Import row[{currentRow}]: Daerah perusahaan ini tidak ditemukan.");

                        var company = new Company
                        {
                            Id = nibData.Nib,
                            Nib = nibData.Nib,
                            Name = nibData.Name,
                            Npwp = nibData.Npwp,
                            NibStatus = nibData.NibStatus,
                            NibDate = DateTime.SpecifyKind(nibData.NibDate, DateTimeKind.Utc),
                            PhoneNumber = nibData.PhoneNumber,
                            Email = nibData.Email,
                            Address = nibData.Address,
                            BusinessType = nibData.BusinessType,
                            FkRegionId = regionId
                        };

                        dbContext.Add(company);
                        listCompany[nibData.Nib] = company;
                    }

                    ValidateVoyage(voyage, listPort, currentRow);
                }

                if (!model.Any())
                    throw new BadRequestException("Import: Semua data sudah ada");

                await dbContext.AddRangeAsync(model);
                await dbContext.SaveChangesAsync();

                await transaction.CommitAsync();

                return Ok(new { Message = "Data imported successfully.", RowsAffected = model.Count });
            }
            catch
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        private static void ValidateVoyage(PassengerVesselVoyage voyage, Dictionary<string, Port> ports, int currentRow)
        {
            void ThrowIfEmpty(string value, string fieldName) =>
                _ = string.IsNullOrWhiteSpace(value)
                    ? throw new BadRequestException($"Import row[{currentRow}]: {fieldName} tidak boleh kosong")
                    : value;

            ThrowIfEmpty(voyage.FkOwnerId, "Perusahaan");
            ThrowIfEmpty(voyage.VesselName, "Nama Kapal");
            ThrowIfEmpty(voyage.VesselCallSign, "Call Sign");
            ThrowIfEmpty(voyage.RouteNumber, "Trayek");

            if (voyage.RouteType == null)
                throw new BadRequestException($"Import row[{currentRow}]: Format Jenis Trayek salah");

            if (voyage.EstimatedArrivalDate == default || voyage.EstimatedDepartureDate == default)
                throw new BadRequestException($"Import row[{currentRow}]: Waktu Kedatangan/Keberangkatan tidak boleh kosong");

            ThrowIfEmpty(voyage.FkPortOfOriginId, "Pelabuhan Asal");
            ThrowIfEmpty(voyage.FkPortOfDestinationId, "Pelabuhan Tujuan");

            voyage.FkPortOfOriginId = voyage.FkPortOfOriginId.ToUpper();
            voyage.FkPortOfDestinationId = voyage.FkPortOfDestinationId.ToUpper();

            if (!ports.ContainsKey(voyage.FkPortOfOriginId))
                throw new BadRequestException($"Import row[{currentRow}]: Pelabuhan Asal {voyage.FkPortOfOriginId} tidak ditemukan");

            if (!ports.ContainsKey(voyage.FkPortOfDestinationId))
                throw new BadRequestException($"Import row[{currentRow}]: Pelabuhan Tujuan {voyage.FkPortOfDestinationId} tidak ditemukan");

            if (voyage.Transits?.Any(x => string.IsNullOrWhiteSpace(x.FkPortId)) == true)
                throw new BadRequestException($"Import row[{currentRow}]: Pelabuhan Transit tidak boleh kosong");

            // Update all transit port to uppercase
            foreach (var transit in voyage.Transits)
            {
                transit.FkPortId = transit.FkPortId.ToUpper();
            }

            if (voyage.Transits?.Any(x => !ports.ContainsKey(x.FkPortId.ToUpper())) == true)
                throw new BadRequestException($"Import row[{currentRow}]: Salah satu Pelabuhan Transit tidak ditemukan");
        }

        protected override Task<IQueryable<PassengerVesselVoyage>> ApplyQueryAsync(IQueryable<PassengerVesselVoyage> query)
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
            else if (queryType == "transits")
                query = ApplyListQueryWithTransits(query);


            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e =>
                    EF.Functions.ILike(e.VesselName, "%" + keywords + "%") ||
                    EF.Functions.ILike(e.VesselCallSign, "%" + keywords + "%") ||
                    EF.Functions.ILike(e.RouteNumber, "%" + keywords + "%")
                );

            var fkPortOriginId = GetQueryString<string>("fkPortOriginId");
            if (!string.IsNullOrWhiteSpace(fkPortOriginId))
            {
                query = query.Where(e => e.FkPortOfOriginId == fkPortOriginId);
            }

            var fkPortDestinationId = GetQueryString<string>("fkPortDestinationId");
            if (!string.IsNullOrWhiteSpace(fkPortDestinationId))
            {
                query = query.Where(e => e.FkPortOfDestinationId == fkPortDestinationId);
            }

            var estimatedDepartureDate = GetQueryString<string>("estimatedDepartureDate");
            var timeZone = GetQueryString<int?>("timeZone", 7);
            if (!string.IsNullOrEmpty(estimatedDepartureDate))
            {
                var parsedDate = DateTime.Parse(estimatedDepartureDate);
                var startUtcDate = DateTime.SpecifyKind(parsedDate, DateTimeKind.Utc).AddHours(-Convert.ToDouble(timeZone));
                var endUtcDate = startUtcDate.AddHours(24);
                query = query.Where(e => e.EstimatedDepartureDate >= startUtcDate && e.EstimatedDepartureDate <= endUtcDate);
            }

            query = ApplyRoleFilter(query);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }

        protected IQueryable<PassengerVesselVoyage> ApplyCompleteQuery(IQueryable<PassengerVesselVoyage> query)
        {
            query = query.Include(e => e.Owner)
                .Include(e => e.Owner).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
                .Include(e => e.PortOfOrigin).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
                .Include(e => e.PortOfDestination).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
                .Include(e => e.Transits).ThenInclude(x => x.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent);

            return query;
        }

        protected IQueryable<PassengerVesselVoyage> ApplyViewQuery(IQueryable<PassengerVesselVoyage> query)
        {
            query = query.Include(e => e.Owner)
                .Include(e => e.Owner).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
                .Include(e => e.PortOfOrigin).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
                .Include(e => e.PortOfDestination).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
                .Include(e => e.Transits).ThenInclude(x => x.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent);

            return query;
        }

        protected IQueryable<PassengerVesselVoyage> ApplyEditQuery(IQueryable<PassengerVesselVoyage> query)
        {
            query = query.Include(e => e.Owner)
                .Include(e => e.Owner).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
                .Include(e => e.PortOfOrigin).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
                .Include(e => e.PortOfDestination).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
                .Include(e => e.Transits).ThenInclude(x => x.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent);

            return query;
        }

        protected IQueryable<PassengerVesselVoyage> ApplyListQuery(IQueryable<PassengerVesselVoyage> query)
        {
            query = query.Include(e => e.Owner)
                .Include(e => e.PortOfOrigin)
                .Include(e => e.PortOfDestination);

            return query;
        }

        protected IQueryable<PassengerVesselVoyage> ApplyListQueryWithTransits(IQueryable<PassengerVesselVoyage> query)
        {
            query = query
                .Include(e => e.PortOfOrigin)
                .Include(e => e.PortOfDestination)
                .Include(e => e.Transits).ThenInclude(x => x.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent);

            return query;
        }

        protected IQueryable<PassengerVesselVoyage> ApplyRoleFilter(IQueryable<PassengerVesselVoyage> query)
        {
            var nib = userResolverService.GetNib();
            var userId = userResolverService.GetNameIdentifier();
            var isAdmin = userResolverService.IsAdministrator();

            if (!string.IsNullOrWhiteSpace(nib))
                query = query.Where(e => e.FkOwnerId == nib);

            return query;
        }
    }
}
