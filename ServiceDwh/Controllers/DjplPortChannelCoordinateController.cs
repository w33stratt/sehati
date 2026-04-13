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
    [Route("api/v1/port/channel/coordinate")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplPortChannelCoordinateController : ReadOnlyControllerAsync<DjplPortChannelCoordinate, long>
    {
        private readonly ILogger<DjplPortChannelCoordinateController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplPortChannelCoordinateController(
            DwhDbContext dbContext,
            ILogger<DjplPortChannelCoordinateController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplPortChannelCoordinate>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplPortChannelCoordinate> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplPortChannelCoordinate>> ApplyQueryAsync(IQueryable<DjplPortChannelCoordinate> query)
        {
            var portId = GetQueryString<string>("portId");
            if (!string.IsNullOrWhiteSpace(portId))
                query = query.Where(e => e.PortId == portId);

            var portChannelId = GetQueryString<string>("portChannelId");
            if (!string.IsNullOrWhiteSpace(portChannelId))
                query = query.Where(e => e.PortChannelId == portChannelId);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
