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
	[Route("api/v1/port")]
	[Authorize(Policy = "Bearer")]
	public class PortController : CrudControllerAsync<Port, string>
	{
		private readonly ILogger<PortController> logger;
		private readonly IAuthorizationService authorizationService;

        public PortController(
            SehatiDbContext dbContext,
            ILogger<PortController> logger,
            IAuthorizationService authorizationService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

		public override Task<IList<Port>> GetAllAsync()
		{
			return base.GetAllAsync();
		}

		public override Task<long> CountAsync()
		{
			return base.CountAsync();
		}

		public override Task<Port> GetAsync(string id)
		{
			return base.GetAsync(id);
		}

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<string> PostAsync([FromBody] Port model)
		{
			return base.PostAsync(model);
		}

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<string> PutAsync([FromBody] Port model)
		{
			return base.PutAsync(model);
		}

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<string> DeleteAsync(string id)
		{
			return base.DeleteAsync(id);
		}

		protected override Task<IQueryable<Port>> ApplyQueryAsync(IQueryable<Port> query)
		{
			var queryType = GetQueryString<string>("queryType");
			if (queryType == "complete")
			{
				query = query
					.Include(e => e.SatuanKerja)
					.Include(e => e.Region).ThenInclude(e => e.Parent);
			}
			else if (queryType == "region")
			{
				query = query
					.Include(e => e.Region).ThenInclude(e => e.Parent);
			}

			var isActive = GetQueryString<bool?>("isActive");
			if (isActive.HasValue)
				query = query.Where(e => e.IsActive == isActive);

			var keywords = GetQueryString<string>("keywords");
			if (!string.IsNullOrWhiteSpace(keywords))
				query = query.Where(e =>
					EF.Functions.ILike(e.Name, "%" + keywords + "%") ||
					EF.Functions.ILike(e.Region.Name, "%" + keywords + "%") ||
					EF.Functions.ILike(e.Region.Parent.Name, "%" + keywords + "%")
				);

			query = query.AsNoTracking();

			return base.ApplyQueryAsync(query);
		}
	}
}
