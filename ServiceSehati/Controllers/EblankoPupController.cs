using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
using Model.Layanan.EBLANKO;
using ServiceSehati.Data;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/eblanko-pup")]
    [Authorize(Policy = "Bearer")]
    public class EblankoPupController : CrudControllerAsync<EblankoPup, long>
    {
        private readonly ILogger<EblankoPupController> logger;
        private readonly IAuthorizationService authorizationService;

        public EblankoPupController(
            SehatiDbContext dbContext,
            ILogger<EblankoPupController> logger,
            IAuthorizationService authorizationService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        public override Task<IList<EblankoPup>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        public override Task<EblankoPup> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PostAsync([FromBody] EblankoPup model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PutAsync([FromBody] EblankoPup model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }

        protected override Task<IQueryable<EblankoPup>> ApplyQueryAsync(IQueryable<EblankoPup> query)
        {
            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e =>
                    EF.Functions.ILike(e.Label, "%" + keywords + "%")
                );
         
            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
