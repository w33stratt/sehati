using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
using ServiceSehati.Data;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/satuan-kerja")]
    [Authorize(Policy = "Bearer")]
    public class SatuanKerjaController : CrudControllerAsync<SatuanKerja, string>
    {
        private readonly ILogger<SatuanKerjaController> logger;
        private readonly IAuthorizationService authorizationService;

        public SatuanKerjaController(
            SehatiDbContext dbContext,
            ILogger<SatuanKerjaController> logger,
            IAuthorizationService authorizationService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        public override Task<IList<SatuanKerja>> GetAllAsync()
        {
            return base.GetAllAsync();
        }       

        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        public override Task<SatuanKerja> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<string> PostAsync([FromBody] SatuanKerja model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<string> PutAsync([FromBody] SatuanKerja model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<string> DeleteAsync(string id)
        {
            return base.DeleteAsync(id);
        }

        protected override Task<IQueryable<SatuanKerja>> ApplyQueryAsync(IQueryable<SatuanKerja> query)
        {
            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e =>
                    EF.Functions.ILike(e.Name, "%" + keywords + "%")
                );

            var category = GetQueryString<string>("category");
            if (category == "port-authority")
                query = query.Where(e => e.Category == "KANTOR KESYAHBANDARAN DAN OTORITAS PELABUHAN");
            else if (category == "navigation-district")
                query = query.Where(e => e.Category == "DISTRIK NAVIGASI");

            var isActive = GetQueryString<bool?>("isActive");
            if (isActive.HasValue)
                query = query.Where(e => e.IsActive == isActive);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}