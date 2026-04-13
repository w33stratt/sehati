using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Helpers;
using Model.Common;
using Model.Constant;
using ServiceSehati.Data;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/[controller]")]
    [Authorize(Policy = "Bearer")]
    public class RegionController : ReadOnlyControllerAsync<Region, string>
    {
        private readonly ILogger<RegionController> logger;
        private readonly IAuthorizationService authorizationService;

        public RegionController(
            SehatiDbContext dbContext,
            ILogger<RegionController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = SehatiPrivilege.ReadRegion)]
        public override Task<IList<Region>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiPrivilege.ReadRegion)]
        public override Task<Region> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiPrivilege.ReadRegion)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override IQueryable<Region> Page(IQueryable<Region> query, int pageBegin, int pageLength)
        {
            // Limit Region to 1000
            var newPageLength = pageLength;
            if (pageLength > 1000 || pageLength < 1)
                newPageLength = 1000;

            return base.Page(query, pageBegin, newPageLength);
        }

        protected override Task<IQueryable<Region>> ApplyQueryAsync(IQueryable<Region> query)
        {
            var queryType = GetQueryString<string>("queryType");
            if (queryType == "complete")
                query = query.Include(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

            var type = GetQueryString<int?>("type");
            if (type.HasValue)
                query = query.Where(e => e.Type == type);

            var types = GetQueryStrings<string>("types");
            if (types.Count() != 0)
                query = query.Where(e => types.Contains(e.Type.ToString()));

            var keywords = GetQueryString<string>("keywords", null);
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.Name, "%" + keywords + "%"));

            var parentId = GetQueryString<string>("parentId", null);
            if (!string.IsNullOrWhiteSpace(parentId))
                query = query.Where(e => e.FkParentId == parentId);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
