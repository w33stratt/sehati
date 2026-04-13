﻿using Flurl;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Threading.Tasks;

namespace ServicePortal.Services
{
    public class SupersetService
    {
        private readonly SupersetAccessToken accessToken;
        private readonly HttpClient httpClient;
        private readonly string host;
        private readonly string username;
        private readonly string password;
        private readonly string firstName;
        private readonly string lastName;
        private readonly ILogger<SupersetService> logger;

        public SupersetService(
            IConfiguration configuration,
            HttpClient httpClient,
            SupersetAccessToken accessToken,
            ILogger<SupersetService> logger
        )
        {
            host = configuration.GetSection("Superset").GetSection("Host").Value;
            username = configuration.GetSection("Superset").GetSection("Username").Value;
            password = configuration.GetSection("Superset").GetSection("Password").Value;
            firstName = configuration.GetSection("Superset").GetSection("FirstName").Value;
            lastName = configuration.GetSection("Superset").GetSection("LastName").Value;

            this.accessToken = accessToken;
            this.httpClient = httpClient;
            this.logger = logger;
        }

        public async Task<string> GetAccessToken()
        {
            var url = new Url($"{host}").AppendPathSegments("api", "v1", "security", "login");

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri());
            var content = new StringContent(JsonConvert.SerializeObject(new
            {
                username = username,
                password = password,
                provider = "db",
                refresh = "false",
            }));
            content.Headers.ContentType = new MediaTypeHeaderValue("application/json");
            request.Content = content;

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            var responseString = await response.Content.ReadAsStringAsync();
            var result = JsonConvert.DeserializeObject<Dictionary<string, string>>(responseString);
            return result["access_token"];
        }

        public async Task<string> GetGuestToken(string dashboardId)
        {
            if (accessToken.IsExpired())
                accessToken.Token = await GetAccessToken();

            var url = new Url($"{host}").AppendPathSegments("api", "v1", "security", "guest_token/");

            var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri());
            var content = new StringContent(JsonConvert.SerializeObject(new SupersetResourceRequestDto
            {
                Resources = new List<SupersetResource> { new SupersetResource { Id = dashboardId, Type = "dashboard" } },
                Rls = new List<SupersetRowLevelSecurity>(),
                User = new SupersetUser
                {
                    FirstName = firstName,
                    LastName = lastName,
                    Username = username
                }
            }));
            content.Headers.ContentType = new MediaTypeHeaderValue("application/json");
            request.Content = content;

            request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", accessToken.Token);

            var response = await httpClient.SendAsync(request);
            response.EnsureSuccessStatusCode();
            var responseString = await response.Content.ReadAsStringAsync();
            var result = JsonConvert.DeserializeObject<Dictionary<string, string>>(responseString);
            return result["token"];
        }
    }

    public class SupersetAccessToken
    {
        public string Token { get; set; }

        public bool IsExpired()
        {
            if (string.IsNullOrWhiteSpace(Token))
                return true;

            return new JwtSecurityToken(Token).ValidTo < DateTime.UtcNow;
        }
    }

    public class SupersetResource
    {
        [JsonProperty("id")]
        public string Id { get; set; }

        [JsonProperty("type")]
        public string Type { get; set; }
    }

    public class SupersetUser
    {
        [JsonProperty("first_name")]
        public string FirstName { get; set; }

        [JsonProperty("last_name")]
        public string LastName { get; set; }

        [JsonProperty("username")]
        public string Username { get; set; }
    }

    public class SupersetRowLevelSecurity
    {
        [JsonProperty("clause")]
        public string Clause { get; set; }

        [JsonProperty("dataset")]
        public long Dataset { get; set; }
    }

    public class SupersetResourceRequestDto
    {
        [JsonProperty("resources")]
        public List<SupersetResource> Resources { get; set; }

        [JsonProperty("rls")]
        public List<SupersetRowLevelSecurity> Rls { get; set; }

        [JsonProperty("user")]
        public SupersetUser User { get; set; }
    }
}
