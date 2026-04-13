using Flurl;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Model.Dto;
using Newtonsoft.Json;
using System.IO;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;

namespace ServicePortal.Services
{
    public class SehatiDocumentService : IDocumentService
    {
        private readonly ILogger<SehatiDocumentService> logger;
        private readonly HttpClient httpClient;
        private readonly string host;
        private readonly string apiKey;

        public SehatiDocumentService(
            ILogger<SehatiDocumentService> logger,
            HttpClient httpClient,
            IConfiguration configuration
        )
        {
            this.logger = logger;
            this.httpClient = httpClient;

            host = configuration["ServiceDocument:Host"];
            apiKey = configuration["ServiceDocument:ApiKey"];
        }

        public async Task<VerifyDocumentResponseDto> VerifyAsync(VerifyDocumentRequestDto model)
        {
            var url = new Url($"{host}").AppendPathSegments("api", "v1", "esign", "verify");

            using var fileStream = model.File.OpenReadStream();
            var formContent = new MultipartFormDataContent
            {
                { new StreamContent(fileStream), "file", model.FileName },
                { new StringContent(model.FileName), "fileName" },
            };

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = formContent };
            request.Headers.Add("X-API-KEY", apiKey);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            var responseString = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<VerifyDocumentResponseDto>(responseString);
        }
    }
}
