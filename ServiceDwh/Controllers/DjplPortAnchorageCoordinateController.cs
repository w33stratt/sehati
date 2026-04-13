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
    [Route("api/v1/port/anchorage/coordinate")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplPortAnchorageCoordinateController : ReadOnlyControllerAsync<DjplPortAnchorageCoordinate, long>
    {
        private readonly ILogger<DjplPortAnchorageCoordinateController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplPortAnchorageCoordinateController(
            DwhDbContext dbContext,
            ILogger<DjplPortAnchorageCoordinateController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplPortAnchorageCoordinate>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplPortAnchorageCoordinate> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplPortAnchorageCoordinate>> ApplyQueryAsync(IQueryable<DjplPortAnchorageCoordinate> query)
        {
            var portId = GetQueryString<string>("portId");
            if (!string.IsNullOrWhiteSpace(portId))
                query = query.Where(e => e.PortId == portId);

            var portAnchorageId = GetQueryString<string>("portAnchorageId");
            if (!string.IsNullOrWhiteSpace(portAnchorageId))
                query = query.Where(e => e.PortAnchorageId == portAnchorageId);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
