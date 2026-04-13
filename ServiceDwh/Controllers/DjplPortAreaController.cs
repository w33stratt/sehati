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
    [Route("api/v1/port/area")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplPortAreaController : ReadOnlyControllerAsync<DjplPortArea, long>
    {
        private readonly ILogger<DjplPortAreaController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplPortAreaController(
            DwhDbContext dbContext,
            ILogger<DjplPortAreaController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplPortArea>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplPortArea> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplPortArea>> ApplyQueryAsync(IQueryable<DjplPortArea> query)
        {
            var portId = GetQueryString<string>("portId");
            if (!string.IsNullOrWhiteSpace(portId))
                query = query.Where(e => e.PortId == portId);

            var type = GetQueryString<string>("type");
            if (!string.IsNullOrEmpty(type))
                query = query.Where(e => e.Type == type);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
