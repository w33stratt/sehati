using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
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
    public class KbliController : ReadOnlyControllerAsync<Kbli, string>
    {
        private readonly ILogger<KbliController> logger;
        private readonly IAuthorizationService authorizationService;

        public KbliController(
            SehatiDbContext dbContext,
            ILogger<KbliController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = SehatiPrivilege.ReadKbli)]
        public override Task<IList<Kbli>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiPrivilege.ReadKbli)]
        public override Task<Kbli> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiPrivilege.ReadKbli)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override IQueryable<Kbli> Page(IQueryable<Kbli> query, int pageBegin, int pageLength)
        {
            // Limit Kbli to 1000
            var newPageLength = pageLength;
            if (pageLength > 1000 || pageLength < 1)
                newPageLength = 1000;

            return base.Page(query, pageBegin, newPageLength);
        }

        protected override Task<IQueryable<Kbli>> ApplyQueryAsync(IQueryable<Kbli> query)
        {            
            var category = GetQueryString<string>("category");
            if (!string.IsNullOrWhiteSpace(category))
                query = query.Where(e => e.Category == category);

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.Id, "%" + keywords + "%") || EF.Functions.ILike(e.Title, "%" + keywords + "%"));

            var isLeaf = GetQueryString<bool?>("isLeaf");
            if (isLeaf.HasValue && isLeaf.Value)
                query = query.Where(e => e.Id.Length == 5);

            var year = GetQueryString<int?>("year");
            if (year.HasValue)
                query = query.Where(e => e.Year == year);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
