using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
using Model.Job;
using Model.Simponi;
using ServiceSehati.Data;
using ServiceSehati.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/simponi-billing")]
    [Authorize(Policy = "Bearer")]
    public class SimponiBillingController : CrudControllerAsync<SimponiBilling, long>
    {
        private readonly ILogger<SimponiBillingController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly ISimponiService simponiService;
        private readonly IJobService jobService;

        public SimponiBillingController(
            SehatiDbContext dbContext,
            ILogger<SimponiBillingController> logger,
            IAuthorizationService authorizationService,
            ISimponiService simponiService,
            IJobService jobService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.simponiService = simponiService;
            this.jobService = jobService;
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<IList<SimponiBilling>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<SimponiBilling> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PostAsync([FromBody] SimponiBilling model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PutAsync([FromBody] SimponiBilling model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }

        [HttpGet("code/{code}")]
        public async Task<SimponiBilling> GetByCode(string code)
        {
            var billing = await dbContext.Set<SimponiBilling>()
               .Where(e => e.Code == code)
               .Select(e => new SimponiBilling { Id = e.Id, Code = e.Code, PaidDate = e.PaidDate })
               .FirstOrDefaultAsync();

            return billing;
        }

        [HttpGet("status/{simponiBillingCode}")]
        [Authorize(Policy = SehatiRole.Administrator)]
        public async Task<KemenhubSimponiBillingStatusResponseDto> GetBillingStatusAsync(string simponiBillingCode)
        {
            var billing = await dbContext.Set<SimponiBilling>()
               .Where(e => e.Code == simponiBillingCode)
               .Select(e => new SimponiBilling
               {
                   Code = e.Code,
                   EchelonCode = e.EchelonCode,
                   SatkerCode = e.SatkerCode,
                   InvoiceNumber = e.InvoiceNumber                   
               })
               .AsNoTracking()
               .FirstAsync();

            var billingStatus = await simponiService.GetBillingStatusAsync(new KemenhubSimponiBillingStatusRequestDto
            {
                KodeEselon1 = billing.EchelonCode,
                KodeKL = "022",
                KodeSatker = billing.SatkerCode,
                KodeBillingSimponi = billing.Code,
                NoInvoice = billing.InvoiceNumber
            });

            return billingStatus;
        }

        [HttpPost("check")]
        [Authorize(Policy = SehatiRole.Administrator)]
        public async Task<SimponiBilling> CheckBillingStatusAsync([FromBody] CheckBillingStatusJobDto model)
        {
            var billing = await dbContext.Set<SimponiBilling>()
                .Where(e => e.Code == model.SimponiBillingCode)
                .Select(e => new SimponiBilling { Id = e.Id, Code = e.Code, PaidDate = e.PaidDate })
                .FirstOrDefaultAsync();

            // Check anyway to trigger the job
            await jobService.CheckBillingStatusAsync(model);

            return billing;
        }

        protected override Task<IQueryable<SimponiBilling>> ApplyQueryAsync(IQueryable<SimponiBilling> query)
        {
            var isPaid = GetQueryString<bool?>("isPaid");
            if (isPaid.HasValue)
                query = query.Where(e => e.PaidDate != null);

            var isExpired = GetQueryString<bool?>("isExpired");
            if (isExpired.HasValue)
            {
                if (!isExpired.Value)
                    query = query.Where(e => e.ExpiredDate > DateTime.UtcNow);
                else
                    query = query.Where(e => e.ExpiredDate <= DateTime.UtcNow);
            }

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
