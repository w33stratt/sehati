using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
using ServiceSehati.Data;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/vessel")]
    [Authorize(Policy = "Bearer")]
    public class VesselController : ReadOnlyControllerAsync<Vessel, string>
    {
        private readonly ILogger<VesselController> logger;
        private readonly IAuthorizationService authorizationService;

        public VesselController(
            SehatiDbContext dbContext,
            ILogger<VesselController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        public override Task<IList<Vessel>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        public override Task<Vessel> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<Vessel>> ApplyQueryAsync(IQueryable<Vessel> query)
        {
            var keywords = GetQueryString<string>("keywords", null);
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.Name, "%" + keywords + "%"));

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
