using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model.Dwh;
using Model.Dwh.Dto;
using ServiceDwh.Data;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceDwh.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/port")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplPortController : ReadOnlyControllerAsync<DjplPort, string>
    {
        private readonly ILogger<DjplPortController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly IMapper mapper;

        public DjplPortController(
            DwhDbContext dbContext,
            ILogger<DjplPortController> logger,
            IAuthorizationService authorizationService,
            IMapper mapper
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.mapper = mapper;
        }

        public override Task<IList<DjplPort>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplPort> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [HttpGet("{id}/popup")]
        public async Task<DjplPortPopupDto> GetForPopupAsync(string id)
        {
            var port = await GetAsync(id);

            // TODO: SATKERID SHOULD BE NAMED SATKER CODE
            var satuanKerja = await dbContext.Set<DjplSatuanKerja>()
                .Where(e => e.Code == port.SatkerId && e.IsActive == true)
                .Select(e => new DjplSatuanKerja { Id = e.Id, Code = e.Code, Name = e.Name })
                .AsNoTracking()
                .FirstOrDefaultAsync();

            // TODO: FIX THIS AS THIS IS NOT CORRECT MINUS 4 YEARS
            var now = DateTime.UtcNow.AddYears(-4);
            var startOfMonth = new DateTime(now.Year, now.Month, 1, 0, 0, 0, DateTimeKind.Utc);

            // TODO: PORTID IS PORT CODE SINCE THE SOURCE OF DATA IS UNRELIABLE
            var vesselPortOfCalls = await dbContext.Set<DjplVesselPortOfCall>()
                .Where(e => e.PortId == port.Code)
                .Where(e => e.ArrivalDate > startOfMonth && e.ArrivalDate <= now)
                .AsNoTracking()
                .ToListAsync();

            var portDto = mapper.Map<DjplPortPopupDto>(port);
            portDto.SatuanKerjaName = satuanKerja?.Name;
            portDto.VesselArrivalCount = vesselPortOfCalls
                .Where(e => e.ArrivalDate > startOfMonth && e.ArrivalDate <= now)
                .Count();
            portDto.VesselDepartureCount = vesselPortOfCalls
                .Where(e => e.DepartureDate > startOfMonth && e.DepartureDate <= now)
                .Count();
            portDto.VesselInPortCount = vesselPortOfCalls
                .Where(e => e.ArrivalDate <= now && e.DepartureDate >= now)
                .Count();

            return portDto;
        }

        protected override Task<IQueryable<DjplPort>> ApplyQueryAsync(IQueryable<DjplPort> query)
        {
            var isActive = GetQueryString<bool?>("isActive");
            if (isActive.HasValue)
                query = query.Where(e => e.IsActive == isActive);

            var code = GetQueryString<string>("code");
            if (!string.IsNullOrEmpty(code))
                query = query.Where(e => e.Code == code);

            var isWilker = GetQueryString<bool?>("isWilker");
            if (isWilker.HasValue)
                query = query.Where(e => e.IsWilker == isWilker);

            var name = GetQueryString<string>("name");
            if (!string.IsNullOrEmpty(name))
                query = query.Where(e => EF.Functions.ILike(e.Name.ToLower(), "%" + name.ToLower() + "%"));

            var satkerId = GetQueryString<string>("satkerId");
            if (!string.IsNullOrEmpty(satkerId))
                query = query.Where(e => EF.Functions.ILike(e.SatkerId, "%" + satkerId + "%"));

            var regionId = GetQueryString<string>("regionId");
            if (!string.IsNullOrEmpty(regionId))
                query = query.Where(e => EF.Functions.ILike(e.RegionId, "%" + regionId + "%"));

            query = query.AsNoTracking();
            return base.ApplyQueryAsync(query);
        }
    }
}
