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
    [Route("api/v1/port/breakwater")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplPortBreakwaterController : ReadOnlyControllerAsync<DjplPortBreakwater, string>
    {
        private readonly ILogger<DjplPortBreakwaterController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplPortBreakwaterController(
            DwhDbContext dbContext,
            ILogger<DjplPortBreakwaterController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplPortBreakwater>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplPortBreakwater> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplPortBreakwater>> ApplyQueryAsync(IQueryable<DjplPortBreakwater> query)
        {
            var portId = GetQueryString<string>("portId");
            if (!string.IsNullOrWhiteSpace(portId))
                query = query.Where(e => e.PortId == portId);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
