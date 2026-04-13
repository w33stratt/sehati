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
    [Route("api/v1/[controller]")]
    [Authorize(Policy = "Bearer")]
    public class TariffController : CrudControllerAsync<Tariff, long>
    {
        private readonly ILogger<TariffController> logger;
        private readonly IAuthorizationService authorizationService;

        public TariffController(
            SehatiDbContext dbContext,
            ILogger<TariffController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<IList<Tariff>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [HttpGet("path/{path}")]
        [HttpGet("path")]
        public async Task<IList<Tariff>> GetByPath(string path = null)
        {
            var query = (IQueryable<Tariff>)dbContext.Set<Tariff>();
            if (!string.IsNullOrEmpty(path))
            {
                int totalDot = path.Count(c => c == '.');
                query = query.Where(t => EF.Functions.Like(t.Path, $"{path}.%") && t.Path.Length - t.Path.Replace(".", "").Length == totalDot + 1);
            }
            else
            {
                query = query.Where(e => e.Path.Length == 1);
            }

            // ordering
            query = query.OrderBy(e => e.Description);

            var result = await query.ToListAsync();

            return result;
        }

        [HttpGet("code/{code}")]
        public async Task<Tariff> GetByCode(string code)
        {
            if (string.IsNullOrWhiteSpace(code))
            {
                return null;
            }

            var query = (IQueryable<Tariff>)dbContext.Set<Tariff>()
                .Where(e => e.Code == code);

            var result = await query.FirstOrDefaultAsync();

            return result;
        }

        [HttpGet("child")]
        public async Task<IList<Tariff>> GetChild()
        {
            string keywords = GetQueryString<string>("keywords");
            if (string.IsNullOrWhiteSpace(keywords))
            {
                return new List<Tariff>();
            }

            var query = (IQueryable<Tariff>)dbContext.Set<Tariff>();
            // add keyword filter
            query = query.Where(e =>
                EF.Functions.ILike(e.Description, "%" + keywords + "%") ||
                EF.Functions.ILike(e.FullDescription, "%" + keywords + "%") ||
                EF.Functions.ILike(e.Path, "%" + keywords + "%") ||
                EF.Functions.ILike(e.Code, "%" + keywords + "%")
            );
            // get only child
            query = query.Where(e => e.Nominal > 0 || e.Percentage > 0);

            // ordering
            query = query.OrderBy(e => e.Description);

            var result = await query.ToListAsync();

            return result;
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<Tariff> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PostAsync([FromBody] Tariff model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PutAsync([FromBody] Tariff model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }

        protected override Task<IQueryable<Tariff>> ApplyQueryAsync(IQueryable<Tariff> query)
        {
            var queryType = GetQueryString<string>("type");
            if (queryType == "full")
                query = query.Include(e => e.Parent);

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e =>
                    EF.Functions.ILike(e.Description, "%" + keywords + "%") ||
                    EF.Functions.ILike(e.FullDescription, "%" + keywords + "%") ||
                    EF.Functions.ILike(e.Path, "%" + keywords + "%") ||
                    EF.Functions.ILike(e.Code, "%" + keywords + "%")
                );

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
