using AutoMapper;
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
    [Route("api/v1/sbnp")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplSbnpController : ReadOnlyControllerAsync<DjplSbnp, string>
    {
        private readonly ILogger<DjplSbnpController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly IMapper mapper;

        public DjplSbnpController(
            DwhDbContext dbContext,
            ILogger<DjplSbnpController> logger,
            IAuthorizationService authorizationService,
            IMapper mapper
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.mapper = mapper;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplSbnp>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplSbnp> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplSbnp>> ApplyQueryAsync(IQueryable<DjplSbnp> query)
        {
            var dsiNumber = GetQueryString<string>("dsiNumber");
            if (!string.IsNullOrEmpty(dsiNumber))
                query = query.Where(e => EF.Functions.ILike(e.DsiNumber, "%" + dsiNumber + "%"));

            var portCode = GetQueryString<string>("portCode");
            if (!string.IsNullOrEmpty(portCode))
                query = query.Where(e => EF.Functions.ILike(e.PortCode, "%" + portCode + "%"));

            var navigationDistrictCode = GetQueryString<string>("navigationDistrictCode");
            if (!string.IsNullOrEmpty(navigationDistrictCode))
                query = query.Where(e => EF.Functions.ILike(e.NavigationDistrictCode, "%" + navigationDistrictCode + "%"));

            var category = GetQueryString<string>("category");
            if (!string.IsNullOrEmpty(category))
                query = query.Where(e => EF.Functions.ILike(e.Category, "%" + category + "%"));

            var type = GetQueryString<string>("type");
            if (!string.IsNullOrEmpty(type))
                query = query.Where(e => EF.Functions.ILike(e.Type, "%" + type + "%"));

            var name = GetQueryString<string>("name");
            if (!string.IsNullOrEmpty(name))
                query = query.Where(e => EF.Functions.ILike(e.Name, "%" + name + "%"));

            var owner = GetQueryString<string>("owner");
            if (!string.IsNullOrEmpty(owner))
                query = query.Where(e => EF.Functions.ILike(e.Owner, "%" + owner + "%"));

            var isDjpl = GetQueryString<bool?>("isDjpl");
            if (isDjpl.HasValue)
                query = query.Where(e => e.IsDjpl == isDjpl);

            query = query.AsNoTracking();
            return base.ApplyQueryAsync(query);
        }
    }
}
