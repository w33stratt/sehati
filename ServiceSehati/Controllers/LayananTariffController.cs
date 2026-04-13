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
    [Route("api/v1/layanan-tariff")]
    [Authorize(Policy = "Bearer")]
    public class LayananTariffController : CrudControllerAsync<LayananTariff, long>
    {
        private readonly ILogger<LayananTariffController> logger;
        private readonly IAuthorizationService authorizationService;

        public LayananTariffController(
            SehatiDbContext dbContext,
            ILogger<LayananTariffController> logger,
            IAuthorizationService authorizationService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<IList<LayananTariff>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<LayananTariff> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PostAsync([FromBody] LayananTariff model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PutAsync([FromBody] LayananTariff model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }

        protected override Task<IQueryable<LayananTariff>> ApplyQueryAsync(IQueryable<LayananTariff> query)
        {
            var queryType = GetQueryString<string>("queryType");
            if (queryType == "list")
                query = query.Include(e => e.Tariff);

            query = query.AsNoTracking();
            return base.ApplyQueryAsync(query);
        }
    }
}