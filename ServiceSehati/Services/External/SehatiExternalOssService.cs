using Flurl;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Model.Oss.Dto;
using Newtonsoft.Json;
using ServiceSehati.Services.Interfaces;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;

namespace ServiceSehati.Services
{
    public class SehatiExternalOssService : IOssService
    {
        private readonly ILogger<SehatiExternalOssService> logger;
        private readonly HttpClient httpClient;
        private readonly string host;
        private readonly string apiKey;

        public SehatiExternalOssService(
            ILogger<SehatiExternalOssService> logger,
            HttpClient httpClient,
            IConfiguration configuration
        )
        {
            this.logger = logger;
            this.httpClient = httpClient;

            host = configuration["ServiceExternal:Host"];
            apiKey = configuration["ServiceExternal:ApiKey"];
        }

        public async Task<KemenhubOssResponseDto<InquiryNibCompactResponseDto>> InquiryNibAsync(string nib)
        {
            var url = new Url($"{host}").AppendPathSegments("api", "v1", "oss", "inquiry-nib", nib);
            var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
            request.Headers.Add("X-API-KEY", apiKey);

            var response = await httpClient.SendAsync(request);
            var responseString = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<KemenhubOssResponseDto<InquiryNibCompactResponseDto>>(responseString);
        }

        public async Task<KemenhubOssResponseDto<InquiryNibCompactResponseDto>> InquiryNibAsync(InquiryNibRequestDto model)
        {
            var url = new Url($"{host}").AppendPathSegments("api", "v1", "oss", "inquiry-nib");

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
            return JsonConvert.DeserializeObject<KemenhubOssResponseDto<InquiryNibCompactResponseDto>>(responseString);
        }

        public async Task<KemenhubOssResponseDto<InquiryNibLegalResponseDto>> InquiryNibLegalAsync(string nib)
        {
            var url = new Url($"{host}").AppendPathSegments("api", "v1", "oss", "inquiry-nib", nib, "legal");
            var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
            request.Headers.Add("X-API-KEY", apiKey);

            var response = await httpClient.SendAsync(request);
            var responseString = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<KemenhubOssResponseDto<InquiryNibLegalResponseDto>>(responseString);
        }

        public async Task<KemenhubOssResponseDto<InquiryNibLegalResponseDto>> InquiryNibLegalAsync(InquiryNibRequestDto model)
        {
            var url = new Url($"{host}").AppendPathSegments("api", "v1", "oss", "inquiry-nib", "legal");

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
            return JsonConvert.DeserializeObject<KemenhubOssResponseDto<InquiryNibLegalResponseDto>>(responseString);
        }

        public async Task<SendLicenseStatusResponseDto> SendLicenseStatusAsync(SendLicenseStatusRequestDto model)
        {
            var url = new Url($"{host}").AppendPathSegments("api", "v1", "oss", "send-license-status");

            var content = new StringContent(
                 JsonConvert.SerializeObject(model),
                 Encoding.UTF8,
                 "application/json"
            );

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
            request.Headers.Add("X-API-KEY", apiKey);

            var response = await httpClient.SendAsync(request);
            var responseString = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<SendLicenseStatusResponseDto>(responseString);
        }

		public async Task<SendLicenseResponseDto> SendLicenseAsync(SendLicenseRequestDto model)
		{
			var url = new Url($"{host}").AppendPathSegments("api", "v1", "oss", "send-license");

			var content = new StringContent(
				 JsonConvert.SerializeObject(model),
				 Encoding.UTF8,
				 "application/json"
			);

			var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
			request.Headers.Add("X-API-KEY", apiKey);

			var response = await httpClient.SendAsync(request);
			var responseString = await response.Content.ReadAsStringAsync();
			return JsonConvert.DeserializeObject<SendLicenseResponseDto>(responseString);
		}

        // TODO: THIS IS FOR MOCK DATA
        public async Task<ReceiveNibResponseDto> ReceiveNibAsync(ReceiveNibRequestDto model)
        {
            var url = new Url($"{host}").AppendPathSegments("api", "v1", "oss", "receive-nib");

            var content = new StringContent(
                 JsonConvert.SerializeObject(model),
                 Encoding.UTF8,
                 "application/json"
            );

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
            request.Headers.Add("X-API-KEY", apiKey);

            var response = await httpClient.SendAsync(request);
            var responseString = await response.Content.ReadAsStringAsync();
            return JsonConvert.DeserializeObject<ReceiveNibResponseDto>(responseString);
        }
    }
}
