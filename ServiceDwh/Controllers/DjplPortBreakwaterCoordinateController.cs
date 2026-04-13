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
    [Route("api/v1/port/breakwater/coordinate")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplPortBreakwaterCoordinateController : ReadOnlyControllerAsync<DjplPortBreakwaterCoordinate, long>
    {
        private readonly ILogger<DjplPortBreakwaterCoordinateController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplPortBreakwaterCoordinateController(
            DwhDbContext dbContext,
            ILogger<DjplPortBreakwaterCoordinateController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplPortBreakwaterCoordinate>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplPortBreakwaterCoordinate> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplPortBreakwaterCoordinate>> ApplyQueryAsync(IQueryable<DjplPortBreakwaterCoordinate> query)
        {
            var portId = GetQueryString<string>("portId");
            if (!string.IsNullOrWhiteSpace(portId))
                query = query.Where(e => e.PortId == portId);

            var portBreakwaterId = GetQueryString<string>("portBreakwaterId");
            if (!string.IsNullOrWhiteSpace(portBreakwaterId))
                query = query.Where(e => e.PortBreakwaterId == portBreakwaterId);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
