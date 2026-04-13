using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using Model;
using ServiceSehati.Data;
using ServiceSehati.Security;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/layanan-checklist")]
    [Authorize(Policy = "Bearer")]
    public class LayananChecklistController : CrudControllerAsync<LayananChecklist, long>
    {
        private readonly ILogger<LayananChecklistController> logger;
        private readonly IAuthorizationService authorizationService;

        public LayananChecklistController(
            SehatiDbContext dbContext,
            ILogger<LayananChecklistController> logger,
            IAuthorizationService authorizationService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        public override async Task<IList<LayananChecklist>> GetAllAsync()
        {
            return await base.GetAllAsync();
        }

        public override async Task<long> CountAsync()
        {
            var authorizationResult = await authorizationService.AuthorizeAsync(User, new LayananChecklist(), new ReadLayananChecklistRequirement());
            if (!authorizationResult.Succeeded)
                throw new ForbiddenException();

            return await base.CountAsync();
        }

        public override async Task<LayananChecklist> GetAsync(long id)
        {
            var authorizationResult = await authorizationService.AuthorizeAsync(User, new LayananChecklist(), new ReadLayananChecklistRequirement());
            if (!authorizationResult.Succeeded)
                throw new ForbiddenException();

            return await base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PostAsync([FromBody] LayananChecklist model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PutAsync([FromBody] LayananChecklist model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }

        protected override Task<IQueryable<LayananChecklist>> ApplyQueryAsync(IQueryable<LayananChecklist> query)
        {
            var type = GetQueryString<string>("type");
            if (!string.IsNullOrWhiteSpace(type))
                query = query.Where(e => e.Type == (LayananType)Enum.Parse(typeof(LayananType), type));

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e =>
                    EF.Functions.ILike(e.Label, "%" + keywords + "%") ||
                    EF.Functions.ILike(e.Key, "%" + keywords + "%")
                );

            query = query.AsNoTracking();
            return base.ApplyQueryAsync(query);
        }
    }
}