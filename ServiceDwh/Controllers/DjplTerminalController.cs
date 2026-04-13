using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model.Dwh;
using ServiceDwh.Data;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceDwh.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/terminal")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplTerminalController : ReadOnlyControllerAsync<DjplTerminal, string>
    {
        private readonly ILogger<DjplTerminalController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplTerminalController(
            DwhDbContext dbContext,
            ILogger<DjplTerminalController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplTerminal>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplTerminal> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplTerminal>> ApplyQueryAsync(IQueryable<DjplTerminal> query)
        {
            query = query.Include(e => e.Port);

            var name = GetQueryString<string>("name");
            if (!string.IsNullOrEmpty(name))
                query = query.Where(e => EF.Functions.ILike(e.Name, "%" + name + "%"));
            
            var fkPortId = GetQueryString<string>("portId");
            if (!string.IsNullOrEmpty(fkPortId))
                query = query.Where(e => e.FkPortId == fkPortId);

            var code = GetQueryString<string>("code");
            if (!string.IsNullOrEmpty(code))
                query = query.Where(e => e.Code == code);

            query = query.AsNoTracking();
            return base.ApplyQueryAsync(query);
        }
    }
}
