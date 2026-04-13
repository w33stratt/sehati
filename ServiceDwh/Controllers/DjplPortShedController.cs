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
    [Route("api/v1/port/shed")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplPortShedController : ReadOnlyControllerAsync<DjplPortShed, long>
    {
        private readonly ILogger<DjplPortShedController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplPortShedController(
            DwhDbContext dbContext,
            ILogger<DjplPortShedController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplPortShed>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplPortShed> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplPortShed>> ApplyQueryAsync(IQueryable<DjplPortShed> query)
        {
            var portId = GetQueryString<string>("portId");
            if (!string.IsNullOrWhiteSpace(portId))
                query = query.Where(e => e.PortId == portId);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
