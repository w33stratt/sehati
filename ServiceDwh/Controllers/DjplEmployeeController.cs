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
    [Route("api/v1/employee")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplEmployeeController : ReadOnlyControllerAsync<DjplEmployee, string>
    {
        private readonly ILogger<DjplEmployeeController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplEmployeeController(
            DwhDbContext dbContext,
            ILogger<DjplEmployeeController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplEmployee>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplEmployee> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplEmployee>> ApplyQueryAsync(IQueryable<DjplEmployee> query)
        {
            var nik = GetQueryString<string>("nik");
            if (!string.IsNullOrEmpty(nik))
                query = query.Where(e => e.Nik == nik);
            
            var nip = GetQueryString<string>("nip");
            if (!string.IsNullOrEmpty(nip))
                query = query.Where(e => e.Nip == nip);
            
            var name = GetQueryString<string>("name");
            if (!string.IsNullOrEmpty(name))
                query = query.Where(e => EF.Functions.ILike(e.Name.ToLower(), "%" + name.ToLower() + "%"));
            
            var satkerCode = GetQueryString<string>("satkerCode");
            if (!string.IsNullOrEmpty(satkerCode))
                query = query.Where(e => e.SatkerCode == satkerCode);

            var email = GetQueryString<string>("email");
            if (!string.IsNullOrEmpty(email))
                query = query.Where(e => e.Email == email);

            query = query.AsNoTracking();
            return base.ApplyQueryAsync(query);
        }
    }
}
