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
    [Route("api/v1/vessel-annual-inspection-item")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplVesselAnnualInspectionItemController : ReadOnlyControllerAsync<DjplVesselAnnualInspectionItem, long>
    {
        private readonly ILogger<DjplVesselAnnualInspectionItemController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplVesselAnnualInspectionItemController(
            DwhDbContext dbContext,
            ILogger<DjplVesselAnnualInspectionItemController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplVesselAnnualInspectionItem>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplVesselAnnualInspectionItem> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplVesselAnnualInspectionItem>> ApplyQueryAsync(IQueryable<DjplVesselAnnualInspectionItem> query)
        {
            var name = GetQueryString<string>("name");
            if (!string.IsNullOrWhiteSpace(name))
                query = query.Where(e => EF.Functions.ILike(e.ItemName, "%" + name + "%"));

            var category = GetQueryString<string>("category");
            if (!string.IsNullOrWhiteSpace(category))
                query = query.Where(e => e.ItemCategory == category);

            var subCategory = GetQueryString<string>("subCategory");
            if (!string.IsNullOrWhiteSpace(subCategory))
                query = query.Where(e => e.ItemSubCategory == subCategory);

            var vesselName = GetQueryString<string>("vesselName");
            if (!string.IsNullOrWhiteSpace(vesselName))
                query = query.Where(e => e.VesselName == vesselName);

            var isWorthUsing = GetQueryString<bool?>("isWorthUsing");
            if (isWorthUsing.HasValue)
                query = query.Where(e => e.IsWorthUsing == isWorthUsing);

            var appNumber = GetQueryString<string>("appNumber");
            if (!string.IsNullOrWhiteSpace(appNumber))
                query = query.Where(e => e.ApplicationNumber == appNumber);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
