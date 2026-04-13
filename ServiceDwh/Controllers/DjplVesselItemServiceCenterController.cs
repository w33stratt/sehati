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
    [Route("api/v1/vessel-item-service-center")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplVesselItemServiceCenterController : ReadOnlyControllerAsync<DjplVesselItemServiceCenter, long>
    {
        private readonly ILogger<DjplVesselItemServiceCenterController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplVesselItemServiceCenterController(
            DwhDbContext dbContext,
            ILogger<DjplVesselItemServiceCenterController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplVesselItemServiceCenter>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplVesselItemServiceCenter> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplVesselItemServiceCenter>> ApplyQueryAsync(IQueryable<DjplVesselItemServiceCenter> query)
        {
            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.Name, $"%{keywords}%"));

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
