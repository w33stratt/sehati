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
    [Route("api/v1/terminal")]
    [Authorize(Policy = "Bearer")]
    public class TerminalController : CrudControllerAsync<Terminal, string>
    {
        private readonly ILogger<TerminalController> logger;
        private readonly IAuthorizationService authorizationService;

        public TerminalController(
            SehatiDbContext dbContext,
            ILogger<TerminalController> logger,
            IAuthorizationService authorizationService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        public override Task<IList<Terminal>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        public override Task<Terminal> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<string> PostAsync([FromBody] Terminal model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<string> PutAsync([FromBody] Terminal model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<string> DeleteAsync(string id)
        {
            return base.DeleteAsync(id);
        }

        protected override Task<IQueryable<Terminal>> ApplyQueryAsync(IQueryable<Terminal> query)
        {
            var queryType = GetQueryString<string>("queryType");
            if (queryType == "complete")
                query = query.Include(e => e.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent);

            var portId = GetQueryString<string>("portId");
            if (!string.IsNullOrWhiteSpace(portId))
                query = query.Where(e => e.FkPortId == portId);

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.Name, "%" + keywords + "%") ||
                    EF.Functions.ILike(e.Port.Name, "%" + keywords + "%")
                );

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
