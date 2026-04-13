using Flurl;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Diagnostics.HealthChecks;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using Model.Job;
using Newtonsoft.Json;
using ServiceSehati.Services.Interfaces;
using System;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;

namespace ServiceSehati.Services
{
    public class SehatiJobService : IJobService
    {
        private readonly ILogger<SehatiJobService> logger;
        private readonly HttpClient httpClient;
        private readonly string host;
        private readonly string apiKey;

        public SehatiJobService(
            ILogger<SehatiJobService> logger,
            HttpClient httpClient,
            IConfiguration configuration
        )
        {
            this.logger = logger;
            this.httpClient = httpClient;

            host = configuration["ServiceJob:Host"];
            apiKey = configuration["ServiceJob:ApiKey"];
        }

		public async Task<RequestResult> CheckBillingStatusAsync(CheckBillingStatusJobDto model)
		{
            var url = new Url($"{host}").AppendPathSegments("api", "v1", "job", "check-billing-status");

            var content = new StringContent(
              JsonConvert.SerializeObject(model),
              Encoding.UTF8,
              "application/json"
            );

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
            request.Headers.Add("X-API-KEY", apiKey);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            var responseString = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<RequestResult>(responseString);
        }

		public async Task<RequestResult> CheckBillingStatusWithRetryAsync(CheckBillingStatusJobDto model)
		{
			var url = new Url($"{host}").AppendPathSegments("api", "v1", "job", "check-billing-status-retry");

			var content = new StringContent(
			  JsonConvert.SerializeObject(model),
			  Encoding.UTF8,
			  "application/json"
		    );

			var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
			request.Headers.Add("X-API-KEY", apiKey);

			var response = await httpClient.SendAsync(request);
			response.EnsureSuccessStatusCode();
			var responseString = await response.Content.ReadAsStringAsync();
			return JsonConvert.DeserializeObject<RequestResult>(responseString);
		}

		public async Task<RequestResult> SendEmailAsync(EmailRequestDto model)
        {
            var url = new Url($"{host}").AppendPathSegments("api", "v1", "job", "send-email");

            var content = new StringContent(
                 JsonConvert.SerializeObject(model),
                 Encoding.UTF8,
                 "application/json"
            );

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
            request.Headers.Add("X-API-KEY", apiKey);

            try
            {
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                var responseString = await response.Content.ReadAsStringAsync();
                return JsonConvert.DeserializeObject<RequestResult>(responseString);
            }
            catch (Exception ex)
            {
                // TODO: LOG!!!
                // DON'T THROW!!! LIVE AND LET DIE
                return new RequestResult
                {
                    Message = ex.Message,
                    Data = null,
                    StackTrace = ex.StackTrace
                };
            }
        }

        public async Task<HealthStatus> CheckHealthAsync()
        {
			var url = new Url($"{host}").AppendPathSegments("healthz");
			var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
			var response = await httpClient.SendAsync(request);
			response.EnsureSuccessStatusCode();
			var responseString = await response.Content.ReadAsStringAsync();
            return Enum.Parse<HealthStatus>(responseString);
		}
    }
}
