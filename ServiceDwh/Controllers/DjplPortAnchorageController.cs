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
    [Route("api/v1/port/anchorage")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplPortAnchorageController : ReadOnlyControllerAsync<DjplPortAnchorage, string>
    {
        private readonly ILogger<DjplPortAnchorageController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplPortAnchorageController(
            DwhDbContext dbContext,
            ILogger<DjplPortAnchorageController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplPortAnchorage>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplPortAnchorage> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplPortAnchorage>> ApplyQueryAsync(IQueryable<DjplPortAnchorage> query)
        {
            var portId = GetQueryString<string>("portId");
            if (!string.IsNullOrWhiteSpace(portId))
                query = query.Where(e => e.PortId == portId);

            var name = GetQueryString<string>("name");
            if (!string.IsNullOrEmpty(name))
                query = query.Where(e => EF.Functions.ILike(e.Name.ToLower(), "%" + name.ToLower() + "%"));           

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
