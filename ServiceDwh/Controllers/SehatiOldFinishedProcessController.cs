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
    [Route("api/v1/sehati-old-finished-process")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class SehatiOldFinishedProcessController : ReadOnlyControllerAsync<SehatiOldFinishedProcess, string>
    {
        private readonly ILogger<SehatiOldFinishedProcessController> logger;
        private readonly IAuthorizationService authorizationService;

        public SehatiOldFinishedProcessController(
            DwhDbContext dbContext,
            ILogger<SehatiOldFinishedProcessController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        public override Task<IList<SehatiOldFinishedProcess>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<SehatiOldFinishedProcess> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<SehatiOldFinishedProcess>> ApplyQueryAsync(IQueryable<SehatiOldFinishedProcess> query)
        {
            var nib = GetQueryString<string>("nib");
            if (!string.IsNullOrWhiteSpace(nib))
                query = query.Where(e => e.Nib == nib);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
