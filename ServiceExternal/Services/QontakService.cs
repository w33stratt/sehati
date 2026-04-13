using Flurl;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Model.Whatsapp;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Threading.Tasks;

namespace ServiceExternal.Services
{
    public sealed class QontakToken
    {
        private static readonly QontakToken instance = new();
        static QontakToken() { }
        private QontakToken() { }
        public static QontakToken Instance { get { return instance; } }
        public string Token { get; set; }
        public DateTime ExpiredIn { get; set; }

        public bool IsExpired()
        {
            if (string.IsNullOrWhiteSpace(Token))
                return true;

            return DateTime.UtcNow > ExpiredIn;
        }
    }

    public class QontakService : IWhatsappService
    {
        private readonly string host;
        private readonly string userName;
        private readonly string password;
        private readonly string clientId;
        private readonly string clientSecret;
        private readonly string accessToken;
        private readonly HttpClient httpClient;
        private readonly ILogger<QontakService> logger;

        public QontakService(
            IConfiguration configuration,
            HttpClient httpClient,
            ILogger<QontakService> logger
        )
        {
            host = configuration["Whatsapp:Host"];
            userName = configuration["Whatsapp:UserName"];
            password = configuration["Whatsapp:Password"];
            clientId = configuration["Whatsapp:ClientId"];
            clientSecret = configuration["Whatsapp:ClientSecret"];
            accessToken = configuration["Whatsapp:AccessToken"];

            this.httpClient = httpClient;
            this.logger = logger;
        }

        public async Task GetTokenAsync()
        {
            var url = new Url($"{host}").AppendPathSegments("api", "open", "v1", "oauth", "token");

            var model = new Dictionary<string, string>
            {
                { "username", userName },
                { "password", password },
                { "grant_type", "password" },
                { "client_id", clientId },
                { "client_secret", clientSecret }
            };

            var content = new StringContent(
               JsonConvert.SerializeObject(model),
               Encoding.UTF8,
               "application/json"
           );

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            var responseString = await response.Content.ReadAsStringAsync();
            var result = JsonConvert.DeserializeObject<Dictionary<string, object>>(responseString);

            var qontakToken = QontakToken.Instance;
            qontakToken.Token = (string)result["access_token"];
            qontakToken.ExpiredIn = DateTime.UtcNow.AddSeconds((long)result["expires_in"]);
        }

        public async Task<bool> SendMessageAsync(SendWhatsappMessageRequestDto model)
        {
            // TODO: USE OMNI TOKEN OR GET TOKEN EVERYTIME?

            //if (QontakToken.Instance.IsExpired())
            //    await GetTokenAsync();
            //var token = QontakToken.Instance.Token;

            var token = accessToken;

            var url = new Url($"{host}").AppendPathSegments("api", "open", "v1", "broadcasts", "whatsapp", "direct");

            var content = new StringContent(
                JsonConvert.SerializeObject(model),
                Encoding.UTF8,
                "application/json"
            );

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);
            var response = await httpClient.SendAsync(request);
            var responseString = await response.Content.ReadAsStringAsync();
            return true;
        }
    }
}
