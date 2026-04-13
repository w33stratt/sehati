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
    [Route("api/v1/region")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplRegionController : ReadOnlyControllerAsync<DjplRegion, string>
    {
        private readonly ILogger<DjplRegionController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplRegionController(
            DwhDbContext dbContext,
            ILogger<DjplRegionController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplRegion>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplRegion> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplRegion>> ApplyQueryAsync(IQueryable<DjplRegion> query)
        {
            var type = GetQueryString<int?>("type");
            if (type.HasValue)
                query = query.Where(e => e.Type == type);
            
            var isKelurahan = GetQueryString<bool?>("isKelurahan");
            if (isKelurahan.HasValue)
                query = query.Where(e => e.IsKelurahan == isKelurahan);

            var isCapital = GetQueryString<bool?>("isCapital");
            if (isCapital.HasValue)
                query = query.Where(e => e.IsCapital == isCapital);

            query = query.AsNoTracking();
            return base.ApplyQueryAsync(query);
        }
    }
}
