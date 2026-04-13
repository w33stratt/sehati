using Flurl;
using Microsoft.Extensions.Configuration;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Net.Http;
using System.Threading.Tasks;

namespace ServiceSehati.Services
{
    public class TasklistKeycloakToken
    {
        public string Token { get; set; }

        public bool IsExpired()
        {
            if (string.IsNullOrWhiteSpace(Token))
                return true;

            return new JwtSecurityToken(Token).ValidTo < DateTime.UtcNow;
        }
    }

    public class TasklistKeycloakService
    {
        private readonly HttpClient httpClient;
        private readonly string clientId;
        private readonly string clientSecret;
        private readonly string tokenEndpoint;
        private readonly TasklistKeycloakToken keycloakToken;

        public TasklistKeycloakService(
            HttpClient httpClient,
            IConfiguration configuration,
            TasklistKeycloakToken keycloakToken
            )
        {
            this.httpClient = httpClient;
            this.keycloakToken = keycloakToken;

            clientId = configuration["Tasklist:ClientId"];
            clientSecret = configuration["Tasklist:ClientSecret"];
            tokenEndpoint = configuration["Tasklist:TokenEndpoint"];
        }

        public async Task Login()
        {
            var url = new Url(tokenEndpoint);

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
            var result = JsonConvert.DeserializeObject<Dictionary<string, string>>(responseString);

            keycloakToken.Token = result["access_token"];
        }
    }
}
