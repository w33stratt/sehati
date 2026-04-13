using System.Net.Http;
using System.Net.Http.Headers;
using System.Threading.Tasks;
using Flurl;
using Microsoft.Extensions.Configuration;
using Model.Dwh.Dto;
using Newtonsoft.Json;

namespace ServiceDwh.Services
{
    public class DjplSeafarerCertificateService 
    {
        private readonly HttpClient httpClient;
        private readonly string host;
        private readonly string apiKey;

        public DjplSeafarerCertificateService(
            HttpClient httpClient,
            IConfiguration configuration
            )
        {
            this.httpClient = httpClient;
            host = configuration["SertifikatPelaut:Host"];
            apiKey = configuration["SertifikatPelaut:ApiKey"];
        }

        public async Task<DjplSeafarerCertificateResponseDto> GetCertificateAsync(string code)
        {
            var url = new Url($"{host}").AppendPathSegments($"api/pelaut/sertifikat/{code}");
            var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
            request.Headers.Add("apikey", apiKey);
            request.Headers.AcceptEncoding.Add(new StringWithQualityHeaderValue("gzip"));
            request.Headers.AcceptEncoding.Add(new StringWithQualityHeaderValue("deflate"));
            request.Headers.AcceptEncoding.Add(new StringWithQualityHeaderValue("br"));

            var response = await httpClient.SendAsync(request);
            var responseString = await response.Content.ReadAsStringAsync();
            var result = JsonConvert.DeserializeObject<DjplSeafarerCertificateResponseDto>(responseString);
            return result;
        }    
    }
}
