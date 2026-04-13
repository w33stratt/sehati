using Flurl;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Model.Simponi;
using Newtonsoft.Json;
using Polly;
using Polly.Retry;
using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Threading.Tasks;

namespace ServiceSehati.Services
{
    public sealed class SimponiWso2Token
    {
        private static readonly SimponiWso2Token instance = new();
        static SimponiWso2Token() { }
        private SimponiWso2Token() { }
        public static SimponiWso2Token Instance { get { return instance; } }
        public string Token { get; set; }
        public DateTime ExpiredIn { get; set; }

        public bool IsExpired()
        {
            if (string.IsNullOrWhiteSpace(Token))
                return true;

            return DateTime.UtcNow > ExpiredIn;
        }
    }

    public class SimponiWso2Service : ISimponiService
    {
        private readonly string host;
        private readonly string clientId;
        private readonly string clientSecret;
        private readonly string version;
        private readonly HttpClient httpClient;
        private readonly ILogger<SimponiWso2Service> logger;

        public SimponiWso2Service(
            IConfiguration configuration,
            HttpClient httpClient,
            ILogger<SimponiWso2Service> logger
        )
        {
            host = configuration["Simponi:Wso2:Host"];
            clientId = configuration["Simponi:Wso2:ClientId"];
            clientSecret = configuration["Simponi:Wso2:ClientSecret"];
            version = configuration["Simponi:Wso2:Version"];

            this.httpClient = httpClient;
            this.logger = logger;
        }

        public async Task GetTokenAsync()
        {
            var url = new Url($"{host}").AppendPathSegments("apis", "token");

            var result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var content = new Dictionary<string, string>
                {
                    { "grant_type", "client_credentials" },
                    { "client_id", clientId },
                    { "client_secret", clientSecret }
                };

                var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = new FormUrlEncodedContent(content) };
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                var responseString = await response.Content.ReadAsStringAsync();
                return JsonConvert.DeserializeObject<SimponiWso2TokenResponseDto>(responseString);
            });

            var wso2Token = SimponiWso2Token.Instance;
            wso2Token.Token = result.AccessToken;
            wso2Token.ExpiredIn = DateTime.UtcNow.AddSeconds(result.ExpiresIn);
        }

        public async Task<KemenhubSimponiPaymentRequestResponseDto> GenerateBillingAsync(KemenhubSimponiPaymentRequestDto model)
        {
            if (SimponiWso2Token.Instance.IsExpired())
                await GetTokenAsync();

            var wso2Token = SimponiWso2Token.Instance.Token;

            var url = new Url($"{host}")
              .AppendPathSegments("apis", "simponi", version, "paymentrequest");

            KemenhubSimponiPaymentRequestResponseDto result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var stringPayload = JsonConvert.SerializeObject(model);
                var content = new StringContent(
                    JsonConvert.SerializeObject(model),
                    Encoding.UTF8,
                    "application/json"
                );

                var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", wso2Token);
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                var responseString = await response.Content.ReadAsStringAsync();
                return JsonConvert.DeserializeObject<KemenhubSimponiPaymentRequestResponseDto>(responseString);
            });

            return result;
        }

        public async Task<KemenhubSimponiBillingStatusResponseDto> GetBillingStatusAsync(KemenhubSimponiBillingStatusRequestDto model)
        {
            if (SimponiWso2Token.Instance.IsExpired())
                await GetTokenAsync();

            var wso2Token = SimponiWso2Token.Instance.Token;

            var url = new Url($"{host}")
              .AppendPathSegments("apis", "simponi", version, "billingstatus");

            KemenhubSimponiBillingStatusResponseDto result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var content = new StringContent(
                    JsonConvert.SerializeObject(model),
                    Encoding.UTF8,
                    "application/json"
                );

                var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", wso2Token);
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                var responseString = await response.Content.ReadAsStringAsync();
                return JsonConvert.DeserializeObject<KemenhubSimponiBillingStatusResponseDto>(responseString);
            });

            return result;
        }

        private static AsyncRetryPolicy GetRetryPolicy()
        {
            return Policy
                .Handle<Exception>()
                .WaitAndRetryAsync(3, _ => TimeSpan.FromMilliseconds(500));
        }
    }

    public class SimponiWso2TokenResponseDto
    {
        [JsonProperty("access_token")]
        public string AccessToken { get; set; }

        [JsonProperty("scope")]
        public string Scope { get; set; }

        [JsonProperty("token_type")]
        public string TokenType { get; set; }

        [JsonProperty("expires_in")]
        public long ExpiresIn { get; set; }
    }
}
