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
    [Route("api/v1/state-vessel")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplStateVesselController : ReadOnlyControllerAsync<DjplStateVessel, int>
    {
        private readonly ILogger<DjplStateVesselController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplStateVesselController(
            DwhDbContext dbContext,
            ILogger<DjplStateVesselController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplStateVessel>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplStateVessel> GetAsync(int id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplStateVessel>> ApplyQueryAsync(IQueryable<DjplStateVessel> query)
        {
            var vesselName = GetQueryString<string>("vesselName");
            if (!string.IsNullOrWhiteSpace(vesselName))
                query = query.Where(e => e.VesselName == vesselName);

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.VesselName, $"%{keywords}%"));

            var satuanKerjaCode = GetQueryString<string>("satuanKerjaCode");
            if (!string.IsNullOrWhiteSpace(satuanKerjaCode))
                query = query.Where(e => e.SatuanKerjaCode == satuanKerjaCode);

            var satuanKerjaId = GetQueryString<string>("satuanKerjaId");
            if (!string.IsNullOrWhiteSpace(satuanKerjaId))
                query = query.Where(e => e.SatuanKerjaId == satuanKerjaId);
            
            var classification = GetQueryString<string>("classification");
            if (!string.IsNullOrWhiteSpace(classification))
                query = query.Where(e => e.VesselClassifications == classification);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
