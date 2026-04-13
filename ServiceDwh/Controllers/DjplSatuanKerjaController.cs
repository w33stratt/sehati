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
    [Route("api/v1/satuan-kerja")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplSatuanKerjaController : ReadOnlyControllerAsync<DjplSatuanKerja, string>
    {
        private readonly ILogger<DjplSatuanKerjaController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplSatuanKerjaController(
            DwhDbContext dbContext,
            ILogger<DjplSatuanKerjaController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplSatuanKerja>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplSatuanKerja> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplSatuanKerja>> ApplyQueryAsync(IQueryable<DjplSatuanKerja> query)
        {
            var isActive = GetQueryString<bool?>("isActive");
            if (isActive.HasValue)
                query = query.Where(e => e.IsActive == isActive);

            var category = GetQueryString<string>("category");
            if (!string.IsNullOrEmpty(category))
                query = query.Where(e => EF.Functions.ILike(e.Category.ToLower(), "%" + category.ToLower() + "%"));

            var categories = GetQueryStrings<string>("categories");
            if (categories.Any())
                query = query.Where(e => categories.Contains(e.Category));

            var name = GetQueryString<string>("name");
            if (!string.IsNullOrEmpty(name))
                query = query.Where(e => EF.Functions.ILike(e.Name.ToLower(), "%" + name.ToLower() + "%"));

            var code = GetQueryString<string>("code");
            if (!string.IsNullOrEmpty(code))
                query = query.Where(e => e.Code == code);

            var type = GetQueryString<string>("type");
            if (!string.IsNullOrEmpty(type))
                query = query.Where(e => e.Type == type);

            query = query.AsNoTracking();
            return base.ApplyQueryAsync(query);
        }
    }
}
