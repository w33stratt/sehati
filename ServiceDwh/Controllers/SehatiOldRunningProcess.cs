using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model.Dwh;
using ServiceDwh.Data;
using ServiceDwh.Services;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceDwh.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/sehati-old-running-process")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class SehatiOldRunningProcessController : ReadOnlyControllerAsync<SehatiOldRunningProcess, string>
    {
        private readonly ILogger<SehatiOldRunningProcessController> logger;
        private readonly IAuthorizationService authorizationService;

        public SehatiOldRunningProcessController(
            DwhDbContext dbContext,
            ILogger<SehatiOldRunningProcessController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        public override Task<IList<SehatiOldRunningProcess>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<SehatiOldRunningProcess> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        public override Task<long> CountAsync()

        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<SehatiOldRunningProcess>> ApplyQueryAsync(IQueryable<SehatiOldRunningProcess> query)
        {
            var nib = GetQueryString<string>("nib");
            if (!string.IsNullOrWhiteSpace(nib))
                query = query.Where(e => e.Nib == nib);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
