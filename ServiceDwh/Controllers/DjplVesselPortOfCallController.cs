using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.ModelBinding.Validation;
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
    [Route("api/v1/vessel/port-of-call")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplVesselPortOfCallController : ReadOnlyControllerAsync<DjplVesselPortOfCall, string>
    {
        private readonly ILogger<DjplVesselPortOfCallController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplVesselPortOfCallController(
            DwhDbContext dbContext,
            ILogger<DjplVesselPortOfCallController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplVesselPortOfCall>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplVesselPortOfCall> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplVesselPortOfCall>> ApplyQueryAsync(IQueryable<DjplVesselPortOfCall> query)
        {
            var vesselId = GetQueryString<string>("vesselId");
            if (!string.IsNullOrWhiteSpace(vesselId))
                query = query.Where(e => EF.Functions.ILike(e.VesselId, vesselId));

            var vesselName = GetQueryString<string>("vesselName");
            if (!string.IsNullOrWhiteSpace(vesselName))
                query = query.Where(e => e.VesselName == vesselName);

            var portId = GetQueryString<string>("portId");
            if (!string.IsNullOrWhiteSpace(portId))
                query = query.Where(e => e.PortId == portId);

            var portName = GetQueryString<string>("portName");
            if (!string.IsNullOrWhiteSpace(portName))
                query = query.Where(e => e.PortName == portName);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
