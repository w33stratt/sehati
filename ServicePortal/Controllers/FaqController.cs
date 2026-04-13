using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
using Model.Portal;
using ServicePortal.Data;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServicePortal.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/[controller]")]
    [Authorize(Policy = "Bearer")]
    public class FaqController : CrudControllerAsync<Faq, long>
    {
        private readonly ILogger<FaqController> logger;
        private readonly IAuthorizationService authorizationService;

        public FaqController(
            PortalDbContext dbContext,
            ILogger<FaqController> logger,
            IAuthorizationService authorizationService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<IList<Faq>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<Faq> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [HttpGet("published")]
        [AllowAnonymous]
        public async Task<IList<Faq>> GetAllPublishedAsync()
        {
            var query = dbContext.Set<Faq>()
                .Where(e => e.IsPublished == true);

            query = await ApplyQueryAsync(query);
            query = ApplyPageAndSort(query);

            var faqs = await query.ToListAsync();
            return faqs;
        }

        [HttpGet("{id}/published")]
        [AllowAnonymous]
        public async Task<Faq> GetPublishedByIdAsync(long id)
        {
            var query = dbContext.Set<Faq>()
                .Where(e => e.Id == id && e.IsPublished == true);
            query = await ApplyQueryAsync(query);
            var faq = await query.FirstAsync();
            return faq;
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> PostAsync([FromBody] Faq model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> PutAsync([FromBody] Faq model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }

        protected override Task<IQueryable<Faq>> ApplyQueryAsync(IQueryable<Faq> query)
        {
            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => 
                    EF.Functions.ILike(e.Question, "%" + keywords + "%") ||
                    EF.Functions.ILike(e.Answer, "%" + keywords + "%")
                );

            var questions = GetQueryString<string>("questions");
            if (!string.IsNullOrWhiteSpace(questions))
                query = query.Where(e => 
                    EF.Functions.ILike(e.Question, "%" + questions + "%"));

            var isPublished = GetQueryString<bool?>("isPublished");
            if (isPublished.HasValue)
                query = query.Where(e => e.IsPublished == isPublished.Value);
            
            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
