using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Newtonsoft.Json;
using ServiceSehati.Services.Interfaces;
using System.Net.Http;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace ServiceSehati.Services
{
    public class RecaptchaService : ICaptchaService
    {
        private readonly HttpClient httpClient;
        private readonly string serverKey;
        private readonly ILogger<ICaptchaService> logger;

        public RecaptchaService(
            IConfiguration configuration,
            HttpClient httpClient,
            ILogger<ICaptchaService> logger
        )
        {
            serverKey = configuration["Captcha:ServerKey"];
            this.httpClient = httpClient;
            this.logger = logger;
        }

        public async Task<bool> IsValid(string token)
        {
            var googleVerificationUrl = "https://www.google.com/recaptcha/api/siteverify";
            var response = await httpClient.PostAsync($"{googleVerificationUrl}?secret={serverKey}&response={token}", null);
            var jsonString = await response.Content.ReadAsStringAsync();
            var captchaVerfication = JsonConvert.DeserializeObject<CaptchaResponse>(jsonString);

            if (captchaVerfication.Score < 0.5)
            {
                captchaVerfication.Success = false;
            }

            var result = captchaVerfication.Success;
            return result;
        }

        protected class CaptchaResponse
        {
            [JsonPropertyName("success")]
            public bool Success { get; set; }

            [JsonPropertyName("score")]
            public float Score { get; set; }

            [JsonPropertyName("challenge_ts")]
            public string ChallengeTimeStamp { get; set; }

            [JsonPropertyName("hostname")]
            public string Hostname { get; set; }
        }
    }
}