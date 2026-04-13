using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model.Dwh;
using Model.Dwh.Dto;
using ServiceDwh.Data;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceDwh.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/navigation-district-area")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplNavigationDistrictAreaController : ReadOnlyControllerAsync<DjplNavigationDistrictArea, int>
    {
        private readonly ILogger<DjplNavigationDistrictAreaController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly IMapper mapper;

        public DjplNavigationDistrictAreaController(
            DwhDbContext dbContext,
            ILogger<DjplNavigationDistrictAreaController> logger,
            IAuthorizationService authorizationService,
            IMapper mapper
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.mapper = mapper;
        }

        public override Task<IList<DjplNavigationDistrictArea>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplNavigationDistrictArea> GetAsync(int id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        protected override Task<IQueryable<DjplNavigationDistrictArea>> ApplyQueryAsync(IQueryable<DjplNavigationDistrictArea> query)
        {
            var areaNumber = GetQueryString<int?>("areaNumber");
            if (areaNumber.HasValue)
            {
                query = query.Where(e => e.AreaNumber == areaNumber);
            }

            var satuanKerjaId = GetQueryString<string>("satuanKerjaId");
            if (!string.IsNullOrEmpty(satuanKerjaId))
            {
                query = query.Where(e => e.FkNavigationDistrictId == satuanKerjaId);
            }

            query = query.AsNoTracking();
            return base.ApplyQueryAsync(query);
        }
    }
}
