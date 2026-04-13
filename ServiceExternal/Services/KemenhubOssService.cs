using Flurl;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Model.Oss.Dto;
using Newtonsoft.Json;
using Polly;
using Polly.Retry;
using ServiceExternal.Helpers;
using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Threading.Tasks;

namespace ServiceExternal.Services
{
    public sealed class KemenhubOssToken
    {
        private static readonly KemenhubOssToken instance = new();
        static KemenhubOssToken() { }
        private KemenhubOssToken() { }
        public static KemenhubOssToken Instance { get { return instance; } }
        public string Token { get; set; }
    }

    public class KemenhubOssService : IOssService
    {
        private readonly ILogger<KemenhubOssService> logger;
        private readonly HttpClient httpClient;
        private readonly string host;
        private readonly string userName;
        private readonly string password;

        public KemenhubOssService(
            ILogger<KemenhubOssService> logger,
            HttpClient httpClient,
            IConfiguration configuration
            )
        {
            this.logger = logger;
            this.httpClient = httpClient;
            host = configuration["Oss:Host"];
            userName = configuration["Oss:UserName"];
            password = configuration["Oss:Password"];
        }

        public async Task LoginAsync()
        {
            var url = new Url($"{host}").AppendPathSegments($"login");

            var result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var content = new Dictionary<string, string>
                {
                    { "username", userName },
                    { "password", password },
                };

                var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = new FormUrlEncodedContent(content) };
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                var responseString = await response.Content.ReadAsStringAsync();
                return JsonConvert.DeserializeObject<Dictionary<string, string>>(responseString);
            });

            var ossToken = KemenhubOssToken.Instance;
            ossToken.Token = result["token"];
        }

        public async Task<string> InquiryNibRawAsync(InquiryNibRequestDto model)
        {
            var url = new Url($"{host}").AppendPathSegments($"oss/inqueryNIB");

            var ossToken = await GetAccessTokenAsync();

            var content = new StringContent(
                JsonConvert.SerializeObject(model),
                Encoding.UTF8,
                "application/json"
            );

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", ossToken);
            request.Headers.AcceptEncoding.Add(new StringWithQualityHeaderValue("gzip"));
            request.Headers.AcceptEncoding.Add(new StringWithQualityHeaderValue("deflate"));
            request.Headers.AcceptEncoding.Add(new StringWithQualityHeaderValue("br"));

            var response = await httpClient.SendAsync(request);
            var responseString = await response.Content.ReadAsStringAsync();
            return responseString;
        }

        public async Task<string> InquiryNibRawAsync(string nib)
        {
            return await InquiryNibRawAsync(new InquiryNibRequestDto { Data = new InquiryNibRequestDataDto { Nib = nib } });
        }

        public async Task<KemenhubOssResponseDto<InquiryNibCompactResponseDto>> InquiryNibAsync(InquiryNibRequestDto model)
        {
            var responseString = await InquiryNibRawAsync(model);
            var result = JsonConvert.DeserializeObject<KemenhubOssResponseDto<InquiryNibCompactResponseDto>>(responseString);
            return result;
        }  

        public async Task<KemenhubOssResponseDto<InquiryNibCompactResponseDto>> InquiryNibAsync(string nib)
        {
            return await InquiryNibAsync(new InquiryNibRequestDto { Data = new InquiryNibRequestDataDto { Nib = nib } });
        }

        public async Task<KemenhubOssResponseDto<InquiryNibLegalResponseDto>> InquiryNibLegalAsync(InquiryNibRequestDto model)
        {
            var responseString = await InquiryNibRawAsync(model);
            var settings = new JsonSerializerSettings { ContractResolver = new InquiryNibLegalContractResolver() };
            var result = JsonConvert.DeserializeObject<KemenhubOssResponseDto<InquiryNibLegalResponseDto>>(responseString, settings);
            return result;
        }

        public async Task<KemenhubOssResponseDto<InquiryNibLegalResponseDto>> InquiryNibLegalAsync(string nib)
        {
            return await InquiryNibLegalAsync(new InquiryNibRequestDto { Data = new InquiryNibRequestDataDto { Nib = nib } });
        }      

        public async Task<SendLicenseStatusResponseDto> SendLicenseStatusAsync(SendLicenseStatusRequestDto model)
        {
            var url = new Url($"{host}").AppendPathSegments($"oss/sendLicenseStatus");

            var ossToken = await GetAccessTokenAsync();

            var content = new StringContent(
                JsonConvert.SerializeObject(model),
                Encoding.UTF8,
                "application/json"
            );

            var anu = JsonConvert.SerializeObject(model);
            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", ossToken);
            request.Headers.AcceptEncoding.Add(new StringWithQualityHeaderValue("gzip"));
            request.Headers.AcceptEncoding.Add(new StringWithQualityHeaderValue("deflate"));
            request.Headers.AcceptEncoding.Add(new StringWithQualityHeaderValue("br"));

            var response = await httpClient.SendAsync(request);
            var responseString = await response.Content.ReadAsStringAsync();
            var result = JsonConvert.DeserializeObject<SendLicenseStatusResponseDto>(responseString);
            return result;
        }

		public async Task<SendLicenseResponseDto> SendLicenseAsync(SendLicenseRequestDto model)
		{
			var url = new Url($"{host}").AppendPathSegments($"oss/sendLicense");

			var ossToken = await GetAccessTokenAsync();

			var content = new StringContent(
                JsonConvert.SerializeObject(model),
                Encoding.UTF8,
				"application/json"
			);

            var payload = JsonConvert.SerializeObject(model);
            logger.LogWarning("SEND LICENSE: {@Payload}", payload);

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
			request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", ossToken);
			request.Headers.AcceptEncoding.Add(new StringWithQualityHeaderValue("gzip"));
			request.Headers.AcceptEncoding.Add(new StringWithQualityHeaderValue("deflate"));
			request.Headers.AcceptEncoding.Add(new StringWithQualityHeaderValue("br"));

			var response = await httpClient.SendAsync(request);
			var responseString = await response.Content.ReadAsStringAsync();
			var result = JsonConvert.DeserializeObject<KemenhubOssResponseDto<SendLicenseResponseDto>>(responseString);

            logger.LogWarning("SEND LICENSE RESPONSE: @{Response}", responseString);

            return result.Data;
		}        

        private async Task<string> GetAccessTokenAsync()
        {
            await LoginAsync();
            var ossToken = KemenhubOssToken.Instance;
            return ossToken.Token;
        }

        private AsyncRetryPolicy GetRetryPolicy()
        {
            return Policy
                .Handle<Exception>()
                .WaitAndRetryAsync(3, _ => TimeSpan.FromMilliseconds(500));
        }
	}
}
