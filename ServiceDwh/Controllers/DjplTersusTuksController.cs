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
    [Route("api/v1/tersus-tuks")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplTersusTuksController : ReadOnlyControllerAsync<DjplTersusTuks, string>
    {
        private readonly ILogger<DjplTersusTuksController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplTersusTuksController(
            DwhDbContext dbContext,
            ILogger<DjplTersusTuksController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplTersusTuks>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplTersusTuks> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplTersusTuks>> ApplyQueryAsync(IQueryable<DjplTersusTuks> query)
        {
            var isActive = GetQueryString<bool?>("isActive");
            if (isActive.HasValue)
                query = query.Where(e => e.IsActive == isActive);

            var companyName = GetQueryString<string>("companyName");
            if (!string.IsNullOrEmpty(companyName))
                query = query.Where(e => EF.Functions.ILike(e.CompanyName, "%" + companyName + "%"));

            var permitNumber = GetQueryString<string>("permitNumber");
            if (!string.IsNullOrEmpty(permitNumber))
                query = query.Where(e => EF.Functions.ILike(e.PermitNumber, "%" + permitNumber + "%"));

            var code = GetQueryString<string>("code");
            if (!string.IsNullOrEmpty(code))
                query = query.Where(e => e.Id == code);

            var portCode = GetQueryString<string>("portCode");
            if (!string.IsNullOrEmpty(portCode))
                query = query.Where(e => e.PortCode == portCode);

            var type = GetQueryString<string>("type");
            if (!string.IsNullOrEmpty(type))
                query = query.Where(e => e.Type == type); 

            var satker = GetQueryString<string>("satker");
            if (!string.IsNullOrEmpty(satker))
                query = query.Where(e => EF.Functions.ILike(e.Satker, "%" + satker + "%"));

            var regionCode = GetQueryString<string>("regionCode");
            if (!string.IsNullOrEmpty(regionCode))
                query = query.Where(e => EF.Functions.ILike(e.RegionCode, "%" + regionCode + "%"));

            query = query.AsNoTracking();
            return base.ApplyQueryAsync(query);
        }
    }
}
