using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
using Model.Task;
using ServiceSehati.Data;
using ServiceSehati.Services;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/signer")]
    [Authorize(Policy = "Bearer")]
    public class SignerController : CrudControllerAsync<Signer, long>
    {
        private readonly ILogger<SignerController> logger;
        private readonly IAuthorizationService authorizationService;

        public SignerController(
            SehatiDbContext dbContext,
            ILogger<SignerController> logger,
            IAuthorizationService authorizationService,
            UserResolverService userResolverService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<IList<Signer>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<Signer> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PostAsync([FromBody] Signer model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PutAsync([FromBody] Signer model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }

        protected override Task<IQueryable<Signer>> ApplyQueryAsync(IQueryable<Signer> query)
        {
            query = query.AsNoTracking();
            return base.ApplyQueryAsync(query);
        }
    }
}
