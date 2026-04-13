using Hangfire;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using MicrovacWebCore.Security;
using Model.Job;
using ServiceJob.Jobs;
using System.Threading.Tasks;

namespace ServiceJob.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/job")]
    [ApiKey]
    public class JobController : ControllerBase
    {
        private readonly ILogger<JobController> logger;

        public JobController(ILogger<JobController> logger)
        {
            this.logger = logger;
        }

        [HttpPost("check-billing-status")]
        public Task<IActionResult> CheckBillingStatusAsync([FromBody] CheckBillingStatusJobDto model)
        {
            BackgroundJob.Enqueue<BillingStatusJob>(job =>
                job.CheckBillingStatusAsync(model, 0)
            );

            return Task.FromResult<IActionResult>(Ok(new RequestResult() { Message = "Success" }));
        }

        [HttpPost("check-billing-status-retry")]
        public Task<IActionResult> CheckBillingStatusWithRetryAsync([FromBody] CheckBillingStatusJobDto model)
        {
            BackgroundJob.Enqueue<BillingStatusJob>(job =>
                job.CheckBillingStatusWithRetryAsync(model, 0)
            );

            return Task.FromResult<IActionResult>(Ok(new RequestResult() { Message = "Success" }));
        }

        [HttpPost("send-email")]
        public Task<IActionResult> SendEmailAsync([FromBody] EmailRequestDto model)
        {
            // TODO: HARDCODE!!!! PLEASE CHANGE!!!!
            model.To = "mbahkekong@ciaoindo.com";

            BackgroundJob.Enqueue<EmailJob>(job =>
                job.SendAsync(model)
            );

            return Task.FromResult<IActionResult>(Ok(new RequestResult() { Message = "Success" }));
        }
    }
}
