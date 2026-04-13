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
    [Route("api/v1/seafarer-medical-certificate")]
    [Authorize(Policy = "BearerOrApiKey")]
    public class DjplSeafarerMedicalCertificateController : ReadOnlyControllerAsync<DjplSeafarerMedicalCertificate, long>
    {
        private readonly ILogger<DjplSeafarerMedicalCertificateController> logger;
        private readonly IAuthorizationService authorizationService;

        public DjplSeafarerMedicalCertificateController(
            DwhDbContext dbContext,
            ILogger<DjplSeafarerMedicalCertificateController> logger,
            IAuthorizationService authorizationService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<IList<DjplSeafarerMedicalCertificate>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<DjplSeafarerMedicalCertificate> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }


        protected override Task<IQueryable<DjplSeafarerMedicalCertificate>> ApplyQueryAsync(IQueryable<DjplSeafarerMedicalCertificate> query)
        {
            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.SeafarerName, "%" + keywords + "%")
                || EF.Functions.ILike(e.Number, "%" + keywords + "%")
                || EF.Functions.ILike(e.DoctorName, "%" + keywords + "%")
                );

            var seafarerCode = GetQueryString<long?>("seafarerCode");
            if (seafarerCode.HasValue)
                query = query.Where(e => e.SeafarerCode == seafarerCode);

            var medicalRecordId = GetQueryString<long?>("medicalRecordId");
            if (medicalRecordId.HasValue)
                query = query.Where(e => e.MedicalRecordId == medicalRecordId);

            var serialNumber = GetQueryString<string>("serialNumber");
            if (!string.IsNullOrWhiteSpace(serialNumber))
                query = query.Where(e => e.SerialNumber == serialNumber);

            var doctorRegNumber = GetQueryString<string>("doctorRegNumber");
            if (!string.IsNullOrWhiteSpace(doctorRegNumber))
                query = query.Where(e => e.DoctorRegNumber == doctorRegNumber);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
