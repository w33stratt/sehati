using Hangfire;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Model;
using Model.Job;
using Model.Simponi;
using ServiceJob.Data;
using ServiceJob.Helpers;
using ServiceJob.Services;
using System;
using System.Linq;
using System.Linq.Dynamic.Core;
using System.Threading.Tasks;

namespace ServiceJob.Jobs
{
    public class BillingStatusJob
    {
        private readonly SehatiDbContext dbContext;
        private readonly ILogger<BillingStatusJob> logger;
        private readonly ISehatiService sehatiService;
        private readonly IExternalService externalService;

        public BillingStatusJob(
            ILogger<BillingStatusJob> logger,
            SehatiDbContext dbContext,
            ISehatiService sehatiService,
            IExternalService externalService
        )
        {
            this.logger = logger;
            this.dbContext = dbContext;
            this.sehatiService = sehatiService;
            this.externalService = externalService;
        }

        [Queue("simponi")]
        public async Task CheckBillingStatusWithRetryAsync(CheckBillingStatusJobDto model, int attempt)
        {
            try
            {
                var billing = await dbContext.Set<SimponiBilling>()
                    .Where(e => e.Code == model.SimponiBillingCode)
                    .AsNoTracking()
                    .FirstAsync();

                if (billing.JobCancellationDate != null)
                {
                    logger.LogInformation("Job check billing status {@SimponiBillingCode} cancelled on {@CancellationDate}", model.SimponiBillingCode, billing.JobCancellationDate);
                    return;
                }

                var request = new KemenhubSimponiBillingStatusRequestDto
                {
                    KodeEselon1 = billing.EchelonCode,
                    KodeKL = "022",
                    KodeSatker = billing.SatkerCode,
                    KodeBillingSimponi = billing.Code,
                    NoInvoice = billing.InvoiceNumber
                };

                var status = await externalService.GetBillingStatusAsync(request);
                logger.LogInformation("Received check billing status {@SimponiBillingCode} with code: {@ResponseCode}", model.SimponiBillingCode, status.ResponseCode);

                // Billing expired date is WIB, so we add UTC now with 7 hours
                var expired = billing.ExpiredDate < DateTime.UtcNow.AddHours(7);
                if (status.ResponseCode == BillingResponseCode.Success)
                {
                    await sehatiService.UpdateBillingStatusAsync(new UpdateBillingStatusDto
                    {
                        Id = model.Id,
                        LayananType = model.LayananType,
                        LayananTariffType = model.LayananTariffType,
                        Response = status
                    });
                }
                else if (expired)
                {
                    await sehatiService.RenewBillingAsync(new UpdateBillingStatusDto
                    {
                        Id = model.Id,
                        LayananType = model.LayananType,
                        LayananTariffType = model.LayananTariffType,
                        Response = null
                    });
                }
                else if (status.ResponseCode == BillingResponseCode.NotPaid || status.ResponseCode == BillingResponseCode.NotFound)
                {
                    TimeSpan delay = CalculateExponentialBackoff(attempt);
                    BackgroundJob.Schedule(() => CheckBillingStatusWithRetryAsync(model, attempt + 1), delay);
                    logger.LogInformation("Scheduled check billing status {@SimponiBillingCode} in {@Minutes} minutes.", model.SimponiBillingCode, delay.TotalMinutes);
                }
            }
            catch (Exception ex)
            {
                // If the request fails, schedule a new attempt with a delay
                TimeSpan delay = CalculateExponentialBackoff(attempt);
                BackgroundJob.Schedule(() => CheckBillingStatusWithRetryAsync(model, attempt + 1), delay);
                logger.LogError(ex, "Error on check billing status {@SimponiBillingCode}. Scheduled new attempt in {@Minutes} minutes. Error: {@Message}", model.SimponiBillingCode, delay.TotalMinutes, ex.Message);
            }
        }

        [Queue("simponi")]
        public async Task CheckBillingStatusAsync(CheckBillingStatusJobDto model, int attempt)
        {
            try
            {
                var billing = await dbContext.Set<SimponiBilling>()
                    .Where(e => e.Code == model.SimponiBillingCode)
                    .AsNoTracking()
                    .FirstAsync();

                var request = new KemenhubSimponiBillingStatusRequestDto
                {
                    KodeEselon1 = billing.EchelonCode,
                    KodeKL = "022",
                    KodeSatker = billing.SatkerCode,
                    KodeBillingSimponi = billing.Code,
                    NoInvoice = billing.InvoiceNumber
                };

                var status = await externalService.GetBillingStatusAsync(request);
                logger.LogInformation("Received check billing status {@SimponiBillingCode} with code: {@ResponseCode}", model.SimponiBillingCode, status.ResponseCode);

                if (status.ResponseCode == BillingResponseCode.Success)
                {
                    await sehatiService.UpdateBillingStatusAsync(new UpdateBillingStatusDto
                    {
                        Id = model.Id,
                        LayananType = model.LayananType,
                        LayananTariffType = model.LayananTariffType,
                        Response = status
                    });
                }
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "Error on check billing status {@SimponiBillingCode}. Error: {@Message}", model.SimponiBillingCode, ex.Message);
            }
        }

        public static TimeSpan CalculateExponentialBackoff(int attempt)
        {
            var maxAttempt = Math.Min(attempt, 25); // Limit the maximum attempt to 25
            var minutes = Math.Pow(1.2, maxAttempt);
            minutes = Math.Min(minutes, 60); // Ensure the delay does not exceed 60 minutes
            return TimeSpan.FromMinutes(minutes);
        }
    }
}
