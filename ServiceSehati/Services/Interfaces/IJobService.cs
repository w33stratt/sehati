using Microsoft.Extensions.Diagnostics.HealthChecks;
using MicrovacWebCore.Helpers;
using Model.Job;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Interfaces
{
    public interface IJobService
    {
        Task<HealthStatus> CheckHealthAsync();
        Task<RequestResult> CheckBillingStatusWithRetryAsync(CheckBillingStatusJobDto model);
        Task<RequestResult> SendEmailAsync(EmailRequestDto model);
        Task<RequestResult> CheckBillingStatusAsync(CheckBillingStatusJobDto model);
    }
}
