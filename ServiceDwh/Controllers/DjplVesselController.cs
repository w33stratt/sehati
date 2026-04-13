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
    [Route("api/v1/vessel")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplVesselController : ReadOnlyControllerAsync<DjplVessel, string>
    {
        private readonly ILogger<DjplVesselController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplVesselController(
            DwhDbContext dbContext,
            ILogger<DjplVesselController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplVessel>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplVessel> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [HttpGet("name/{name}")]
        public async Task<DjplVessel> GetByNameAsync(string name)
        {
            var query = dbContext.Set<DjplVessel>().Where(e => EF.Functions.ILike(e.Name, "%" + name + "%"));
            query = await ApplyQueryAsync(query);
            return await query.FirstOrDefaultAsync();
        }

        protected override Task<IQueryable<DjplVessel>> ApplyQueryAsync(IQueryable<DjplVessel> query)
        {
            var callSign = GetQueryString<string>("callSign");
            if (!string.IsNullOrWhiteSpace(callSign))
                query = query.Where(e => e.CallSign == callSign);

            var name = GetQueryString<string>("name");
            if (!string.IsNullOrWhiteSpace(name))
                query = query.Where(e => e.Name == name);

            //var subtypeName = GetQueryString<string>("subtypeName");
            //if (!string.IsNullOrWhiteSpace(subtypeName))
            //    query = query.Where(e => e.SubtypeName == subtypeName);

            //var subtypeNames = GetQueryStrings<string>("subtypeNames");
            //if (subtypeNames != null && subtypeNames.Any())
            //    query = query.Where(e => subtypeNames.Contains(e.SubtypeName));

            //var subtypeCode = GetQueryString<int?>("subtypeCode");
            //if (subtypeCode.HasValue)
            //    query = query.Where(e => e.SubtypeCode == subtypeCode);

            var flag = GetQueryString<string>("flag");
            if (!string.IsNullOrWhiteSpace(flag))
                query = query.Where(e => e.NationalityFlag == flag);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
