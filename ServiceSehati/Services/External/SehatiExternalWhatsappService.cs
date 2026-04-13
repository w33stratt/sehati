using Flurl;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Model.Whatsapp;
using Newtonsoft.Json;
using ServiceSehati.Services.Interfaces;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;

namespace ServiceSehati.Services
{
    public class SehatiExternalWhatsappService : IWhatsappService
    {
        private readonly ILogger<SehatiExternalWhatsappService> logger;
        private readonly HttpClient httpClient;
        private readonly string host;
        private readonly string apiKey;

        public SehatiExternalWhatsappService(
            ILogger<SehatiExternalWhatsappService> logger,
            HttpClient httpClient,
            IConfiguration configuration
        )
        {
            this.logger = logger;
            this.httpClient = httpClient;

            host = configuration["ServiceExternal:Host"];
            apiKey = configuration["ServiceExternal:ApiKey"];
        }

        public async Task<bool> SendMessageAsync(SendWhatsappMessageRequestDto model)
        {
            var url = new Url($"{host}").AppendPathSegments("api", "v1", "whatsapp", "send-message");

            var content = new StringContent(
                 JsonConvert.SerializeObject(model),
                 Encoding.UTF8,
                 "application/json"
            );

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
            request.Headers.Add("X-API-KEY", apiKey);

            var response = await httpClient.SendAsync(request);
            var responseString = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<bool>(responseString);
        }
    }
}
