using Flurl;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Model.Simponi;
using Newtonsoft.Json;
using ServiceSehati.Services.Interfaces;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;

namespace ServiceSehati.Services
{
    public class SehatiExternalSimponiService : ISimponiService
    {
        private readonly ILogger<SehatiExternalSimponiService> logger;
        private readonly HttpClient httpClient;
        private readonly string host;
        private readonly string apiKey;

        public SehatiExternalSimponiService(
            ILogger<SehatiExternalSimponiService> logger,
            HttpClient httpClient,
            IConfiguration configuration
        )
        {
            this.logger = logger;
            this.httpClient = httpClient;

            host = configuration["ServiceExternal:Host"];
            apiKey = configuration["ServiceExternal:ApiKey"];
        }

        public async Task<KemenhubSimponiPaymentRequestResponseDto> GenerateBillingAsync(KemenhubSimponiPaymentRequestDto model)
        {
            var url = new Url($"{host}").AppendPathSegments("api", "v1", "simponi", "billing", "generate");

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
            return JsonConvert.DeserializeObject<KemenhubSimponiPaymentRequestResponseDto>(responseString);
        }

        public async Task<KemenhubSimponiBillingStatusResponseDto> GetBillingStatusAsync(KemenhubSimponiBillingStatusRequestDto model)
        {
            var url = new Url($"{host}").AppendPathSegments("api", "v1", "simponi", "billing", "status");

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
            return JsonConvert.DeserializeObject<KemenhubSimponiBillingStatusResponseDto>(responseString);
        }
    }
}
