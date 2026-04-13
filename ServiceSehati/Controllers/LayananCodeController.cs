using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
using ServiceSehati.Data;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
	[Produces("application/json")]
    [Route("api/v1/layanan-code")]
    [Authorize(Policy = "Bearer")]
    public class LayananCodeController : CrudControllerAsync<LayananCode, long>
    {
        private readonly ILogger<LayananCodeController> logger;
        private readonly IAuthorizationService authorizationService;

        public LayananCodeController(
            SehatiDbContext dbContext,
            ILogger<LayananCodeController> logger,
            IAuthorizationService authorizationService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<IList<LayananCode>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<LayananCode> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PostAsync([FromBody] LayananCode model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PutAsync([FromBody] LayananCode model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }

        protected override Task<IQueryable<LayananCode>> ApplyQueryAsync(IQueryable<LayananCode> query)
        {
			var type = GetQueryString<string>("type");
			if (!string.IsNullOrWhiteSpace(type))
				query = query.Where(e => e.Type == (LayananType)Enum.Parse(typeof(LayananType), type));

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e =>
                    EF.Functions.ILike(e.OssCode, "%" + keywords + "%")
                );

            query = query.AsNoTracking();
            return base.ApplyQueryAsync(query);
        }
    }
}
