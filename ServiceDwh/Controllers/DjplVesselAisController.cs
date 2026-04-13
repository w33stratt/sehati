using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model.Dwh;
using ServiceDwh.Data;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceDwh.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/vessel/ais")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplVesselAisController : ReadOnlyControllerAsync<DjplVesselAis, string>
    {
        private readonly ILogger<DjplVesselAisController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplVesselAisController(
            DwhDbContext dbContext,
            ILogger<DjplVesselAisController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplVesselAis>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplVesselAis> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [HttpGet("latest-by-vessel")]
        [Authorize(Policy = "ExceptCompany")]
        public async Task<List<DjplVesselAis>> GetAllLatestByVessel()
        {
            var query = (IQueryable<DjplVesselAis>)dbContext.Set<DjplVesselAis>();
            query = await ApplyQueryAsync(query);

            var groupedVesselAis = await query
                .GroupBy(e => e.VesselName)
                .Select(g => new
                {
                    g.Key,
                    DjplVesselAises = g.OrderByDescending(e => e.Timestamp).Take(1)
                })
                .ToListAsync();

            return groupedVesselAis.SelectMany(e => e.DjplVesselAises).ToList();
        }

        protected override Task<IQueryable<DjplVesselAis>> ApplyQueryAsync(IQueryable<DjplVesselAis> query)
        {
            var callSign = GetQueryString<string>("callSign");
            if (!string.IsNullOrWhiteSpace(callSign))
                query = query.Where(e => e.CallSign == callSign);

            var vesselName = GetQueryString<string>("vesselName");
            if (!string.IsNullOrWhiteSpace(vesselName))
                query = query.Where(e => e.VesselName == vesselName);

            var subtypeName = GetQueryString<string>("subtypeName");
            if (!string.IsNullOrWhiteSpace(subtypeName))
                query = query.Where(e => e.SubtypeName == subtypeName);

            var subtypeNames = GetQueryStrings<string>("subtypeNames");
            if (subtypeNames != null && subtypeNames.Any())
                query = query.Where(e => subtypeNames.Contains(e.SubtypeName));

            var subtypeCode = GetQueryString<int?>("subtypeCode");
            if (subtypeCode.HasValue)
                query = query.Where(e => e.SubtypeCode == subtypeCode);

            var flag = GetQueryString<string>("flag");
            if (!string.IsNullOrWhiteSpace(flag))
                query = query.Where(e => e.Flag == flag);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
