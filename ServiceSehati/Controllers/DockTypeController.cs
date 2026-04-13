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
    [Route("api/v1/dock-type")]
    [Authorize(Policy = "Bearer")]
    public class DockTypeController : CrudControllerAsync<DockType, long>
    {
        private readonly ILogger<DockTypeController> logger;
        private readonly IAuthorizationService authorizationService;

        public DockTypeController(
            SehatiDbContext dbContext,
            ILogger<DockTypeController> logger,
            IAuthorizationService authorizationService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        public override Task<IList<DockType>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        public override Task<DockType> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PostAsync([FromBody] DockType model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PutAsync([FromBody] DockType model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }

        protected override Task<IQueryable<DockType>> ApplyQueryAsync(IQueryable<DockType> query)
        {
            query = query.AsNoTracking();
            return base.ApplyQueryAsync(query);
        }
    }
}
