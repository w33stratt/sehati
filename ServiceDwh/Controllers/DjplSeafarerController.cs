using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using Model.Dwh;
using ServiceDwh.Data;
using ServiceDwh.Services;

namespace ServiceDwh.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/seafarer")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplSeafarerController : ReadOnlyControllerAsync<DjplSeafarer, string>
    {
        private readonly ILogger<DjplSeafarerController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly DjplSeafarerCertificateService certificateService;

        public DjplSeafarerController(
            DwhDbContext dbContext,
            ILogger<DjplSeafarerController> logger,
            IAuthorizationService authorizationService,
            DjplSeafarerCertificateService certificateService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.certificateService = certificateService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplSeafarer>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplSeafarer> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        //[HttpGet("code/{code}")]
        //public async Task<DjplSeafarer> GetByCodeAsync(string code)
        //{
        //    var seafarer = await dbContext.Set<DjplSeafarer>()
        //        .Where(e => e.Code == code)
        //        .FirstOrDefaultAsync();

        //    return new DjplSeafarer
        //    {
        //        Code = seafarer.Code,
        //        Name = seafarer.Name,
        //        LastCertificateNumber = seafarer.LastCertificateNumber,
        //        LastCertificateName = seafarer.LastCertificateName,
        //        LastCertificateSubName = seafarer.LastCertificateSubName,
        //        LastPosition = seafarer.LastPosition,
        //    };
        //}

        [HttpGet("certificate/code/{code}")]
        public async Task<DjplSeafarer> GetByCertificateCodeAsync(string code)
        {
            var certificateResponse = await certificateService.GetCertificateAsync(code);
            var result = new DjplSeafarer();

            if (certificateResponse.Code != 200)
                throw new BadRequestException(certificateResponse.Message);

            var data = certificateResponse.Data;
            var certificates = data.Certificates.OrderByDescending(e => e.IssuedDate);

            var seafarer = new DjplSeafarer()
            {
                Code = data.Code,
                Name = data.Name,
                LastCertificateNumber = certificates.First()?.Number,
                LastCertificateName = certificates.First()?.Name,
                LastPosition = null
            };

            return seafarer;
        }

        [HttpGet("certificate/number/{certificateNumber}")]
        public async Task<DjplSeafarer> GetByCertificateNumberAsync(string certificateNumber)
        {
            var seafarer = await dbContext.Set<DjplSeafarer>()
                .Where(e => e.LastCertificateNumber == certificateNumber)
                .FirstOrDefaultAsync();

            return new DjplSeafarer
            {
                Code = seafarer.Code,
                Name = seafarer.Name,
                LastCertificateNumber = seafarer.LastCertificateNumber,
                LastCertificateName = seafarer.LastCertificateName,
                LastCertificateSubName = seafarer.LastCertificateSubName,
                LastPosition = seafarer.LastPosition,
            };
        }

        protected override Task<IQueryable<DjplSeafarer>> ApplyQueryAsync(IQueryable<DjplSeafarer> query)
        {
            var code = GetQueryString<string>("code");
            if (!string.IsNullOrWhiteSpace(code))
                query = query.Where(e => e.Code == code);

            var name = GetQueryString<string>("name");
            if (!string.IsNullOrWhiteSpace(name))
                query = query.Where(e => e.Name == name);

            var lastPosition = GetQueryString<string>("lastPosition");
            if (!string.IsNullOrWhiteSpace(lastPosition))
                query = query.Where(e => e.LastPosition == lastPosition);

            var lastVesselId = GetQueryString<string>("lastVesselId");
            if (!string.IsNullOrWhiteSpace(lastVesselId))
                query = query.Where(e => EF.Functions.ILike(e.LastVesselSailingId, lastVesselId));

            var lastVesselName = GetQueryString<string>("lastVesselName");
            if (!string.IsNullOrWhiteSpace(lastVesselName))
                query = query.Where(e => e.LastVesselSailingName == lastVesselName);

            var isActive = GetQueryString<bool?>("isActive");
            if (isActive.HasValue)
                query = query.Where(e => e.IsActive == isActive);

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.Name, "%" + keywords + "%") || EF.Functions.ILike(e.Code, "%" + keywords + "%"));

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
