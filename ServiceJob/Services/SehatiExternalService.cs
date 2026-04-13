using Flurl;
using Microsoft.Extensions.Configuration;
using Model.Simponi;
using Newtonsoft.Json;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;

namespace ServiceJob.Services
{
    public class SehatiExternalService : IExternalService
    {
        private readonly HttpClient httpClient;
        private readonly string host;
        private readonly string apiKey;

        public SehatiExternalService(
            HttpClient httpClient,
            IConfiguration configuration
        )
        {
            this.httpClient = httpClient;

            host = configuration["ServiceExternal:Host"];
            apiKey = configuration["ServiceExternal:ApiKey"];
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
