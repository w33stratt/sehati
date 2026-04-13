using Flurl;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using MicrovacWebCore.Helpers;
using Model.Dto;
using Newtonsoft.Json;
using Newtonsoft.Json.Serialization;
using Polly;
using Polly.Retry;
using System;
using System.Collections.Generic;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Threading.Tasks;

namespace ServiceSehati.Services
{
    public sealed class DjplKeycloakToken
    {
        private static readonly DjplKeycloakToken instance = new();
        static DjplKeycloakToken() { }
        private DjplKeycloakToken() { }
        public static DjplKeycloakToken Instance { get { return instance; } }
        public string Token { get; set; }

        public bool IsExpired()
        {
            if (string.IsNullOrWhiteSpace(Token))
                return true;

            var handler = new JwtSecurityTokenHandler();
            var jsonToken = handler.ReadToken(Token);
            var token = jsonToken as JwtSecurityToken;
            return DateTime.UtcNow > token.ValidTo;
        }
    }

    public class DjplKeycloakService
    {
        private readonly HttpClient httpClient;
        private readonly string host;
        private readonly string realm;
        private readonly string authority;
        private readonly string clientId;
        private readonly string clientSecret;

        public DjplKeycloakService(
            HttpClient httpClient,
            IConfiguration configuration
            )
        {
            this.httpClient = httpClient;
            host = configuration["DjplOidc:Host"];
            realm = configuration["DjplOidc:Realm"];
            authority = configuration["DjplOidc:Authority"];
            clientId = configuration["DjplOidc:SehatiApi:ClientId"];
            clientSecret = configuration["DjplOidc:SehatiApi:ClientSecret"];
        }

        public async Task LoginAsync()
        {
            var url = new Url($"{host}")
               .AppendPathSegments($"/realms/{realm}/protocol/openid-connect/token");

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
                return JsonConvert.DeserializeObject<Dictionary<string, string>>(responseString);
            });

            var keycloakToken = DjplKeycloakToken.Instance;
            keycloakToken.Token = result["access_token"];
        }

        public async Task<List<KeycloakUserDto>> GetUsersAsync(string username = null, string email = null, bool? enabled = null, string firstName = null, string search = null, int? first = null, int? max = null)
        {
            var queryParams = new Dictionary<string, object>
            {
                [nameof(email)] = email,
                [nameof(enabled)] = enabled,
                [nameof(first)] = first,
                [nameof(firstName)] = firstName,
                [nameof(max)] = max,
                [nameof(search)] = search,
                [nameof(username)] = username,
            };

            var url = new Url($"{host}")
              .AppendPathSegments($"/admin/realms/{realm}/users")
              .SetQueryParams(queryParams);

            var keycloakToken = await GetAccessTokenAsync();

            var result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", keycloakToken);
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                var responseString = await response.Content.ReadAsStringAsync();
                return JsonConvert.DeserializeObject<List<KeycloakUserDto>>(responseString);
            });

            return result;
        }

        public async Task<long> CountUsersAsync(string username = null, string email = null, bool? enabled = null, string firstName = null, string search = null, int? first = null, int? max = null)
        {
            var queryParams = new Dictionary<string, object>
            {
                [nameof(email)] = email,
                [nameof(enabled)] = enabled,
                [nameof(first)] = first,
                [nameof(firstName)] = firstName,
                [nameof(max)] = max,
                [nameof(search)] = search,
                [nameof(username)] = username,
            };

            var url = new Url($"{host}")
              .AppendPathSegments($"/admin/realms/{realm}/users/count")
              .SetQueryParams(queryParams);

            var keycloakToken = await GetAccessTokenAsync();

            var result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", keycloakToken);
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                var responseString = await response.Content.ReadAsStringAsync();
                return JsonConvert.DeserializeObject<long>(responseString);
            });

            return result;
        }

        public async Task<KeycloakUserDto> GetUserAsync(string id)
        {
            var url = new Url($"{host}")
              .AppendPathSegments($"/admin/realms/{realm}/users/{id}");

            var keycloakToken = await GetAccessTokenAsync();

            var result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", keycloakToken);
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                var responseString = await response.Content.ReadAsStringAsync();
                return JsonConvert.DeserializeObject<KeycloakUserDto>(responseString);
            });

            return result;
        }

        public async Task<string> GetUserIdAsync(string username)
        {
            var users = await GetUsersAsync(username);
            if (users.Count == 0)
                return null;

            return users.FirstOrDefault()?.Id;
        }

        public async Task<string> CreateUserAsync(KeycloakUserDto model)
        {
            var url = new Url($"{host}")
              .AppendPathSegments($"/admin/realms/{realm}/users");

            var keycloakToken = await GetAccessTokenAsync();

            var result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var content = new StringContent(
                    JsonConvert.SerializeObject(model, new JsonSerializerSettings
                    {
                        ContractResolver = new CamelCasePropertyNamesContractResolver()
                    }),
                    Encoding.UTF8,
                    "application/json"
                );

                var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", keycloakToken);
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                return await response.Content.ReadAsStringAsync();
            });

            var userId = await GetUserIdAsync(model.Username);
            return userId;
        }

        public async Task<bool> UpdateUserAsync(KeycloakUserDto model, List<string> ignoreProperties)
        {
            var url = new Url($"{host}")
              .AppendPathSegments($"/admin/realms/{realm}/users/{model.Id}");

            var keycloakToken = await GetAccessTokenAsync();

            var result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var contractResolver = ignoreProperties.Count > 0
                    ? new IgnorePropertiesContractResolver(ignoreProperties)
                    : new CamelCasePropertyNamesContractResolver();

                var content = new StringContent(
                    JsonConvert.SerializeObject(model, new JsonSerializerSettings
                    {
                        ContractResolver = contractResolver
                    }),
                    Encoding.UTF8,
                    "application/json"
                );

                var request = new HttpRequestMessage(HttpMethod.Put, url.ToUri()) { Content = content };
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", keycloakToken);
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                return response.IsSuccessStatusCode;
            });

            return result;
        }

        public async Task<bool> DeleteUserAsync(string id)
        {
            var url = new Url($"{host}")
              .AppendPathSegments($"/admin/realms/{realm}/users/{id}");

            var keycloakToken = await GetAccessTokenAsync();

            var result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var request = new HttpRequestMessage(HttpMethod.Delete, url.ToUri());
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", keycloakToken);
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                return response.IsSuccessStatusCode;
            });

            return result;
        }

        public async Task<bool> ToggleUserAsync(string id, bool isEnabled)
        {
            var user = await GetUserAsync(id);
            user.RequiredActions = new List<string>();
            user.Enabled = isEnabled;

            var url = new Url($"{host}")
              .AppendPathSegments($"/admin/realms/{realm}/users/{user.Id}");

            var keycloakToken = await GetAccessTokenAsync();

            var result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var content = new StringContent(
                    JsonConvert.SerializeObject(user, new JsonSerializerSettings
                    {
                        ContractResolver = new CamelCasePropertyNamesContractResolver()
                    }),
                    Encoding.UTF8,
                    "application/json"
                );

                var request = new HttpRequestMessage(HttpMethod.Put, url.ToUri()) { Content = content };
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", keycloakToken);
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                return response.IsSuccessStatusCode;
            });

            return result;
        }

        public async Task<string> DeleteUserRealmRolesAsync(string id, List<KeycloakRoleDto> realmRoles)
        {
            var url = new Url($"{host}")
              .AppendPathSegments($"/admin/realms/{realm}/users/{id}/role-mappings/realm");

            var keycloakToken = await GetAccessTokenAsync();

            var result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var content = new StringContent(
                    JsonConvert.SerializeObject(realmRoles, new JsonSerializerSettings
                    {
                        ContractResolver = new CamelCasePropertyNamesContractResolver()
                    }),
                    Encoding.UTF8,
                    "application/json"
                );

                var request = new HttpRequestMessage(HttpMethod.Delete, url.ToUri()) { Content = content };
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", keycloakToken);
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                return await response.Content.ReadAsStringAsync();
            });

            return result;
        }

        public async Task<string> AddUserRealmRolesAsync(string id, List<KeycloakRoleDto> realmRoles)
        {
            var url = new Url($"{host}")
              .AppendPathSegments($"/admin/realms/{realm}/users/{id}/role-mappings/realm");

            var keycloakToken = await GetAccessTokenAsync();

            var result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var content = new StringContent(
                    JsonConvert.SerializeObject(realmRoles, new JsonSerializerSettings
                    {
                        ContractResolver = new CamelCasePropertyNamesContractResolver()
                    }),
                    Encoding.UTF8,
                    "application/json"
                );

                var request = new HttpRequestMessage(HttpMethod.Post, url.ToUri()) { Content = content };
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", keycloakToken);
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                return await response.Content.ReadAsStringAsync();
            });

            return result;
        }

        public async Task<List<KeycloakRoleDto>> GetRealmRolesAsync()
        {
            var url = new Url($"{host}")
              .AppendPathSegments($"/admin/realms/{realm}/roles");

            var keycloakToken = await GetAccessTokenAsync();

            var result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", keycloakToken);
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                var responseString = await response.Content.ReadAsStringAsync();
                return JsonConvert.DeserializeObject<List<KeycloakRoleDto>>(responseString);
            });

            return result;
        }

        public async Task<bool> ResetPasswordAsync(string id, KeycloakCredentialDto credential)
        {
            var url = new Url($"{host}")
              .AppendPathSegments($"/admin/realms/{realm}/users/{id}/reset-password");

            var keycloakToken = await GetAccessTokenAsync();

            var result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var content = new StringContent(
                    JsonConvert.SerializeObject(credential, new JsonSerializerSettings
                    {
                        ContractResolver = new CamelCasePropertyNamesContractResolver()
                    }),
                    Encoding.UTF8,
                    "application/json"
                );

                var request = new HttpRequestMessage(HttpMethod.Put, url.ToUri()) { Content = content };
                request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", keycloakToken);
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                return response.IsSuccessStatusCode;
            });

            return result;
        }

        public async Task<bool> VerifyAccessTokenAsync(string accessToken)
        {
            var url = new Url($"{host}")
              .AppendPathSegments($"/realms/{realm}/protocol/openid-connect/certs");

            // TODO: MAY NEED TO CACHE SIGNING KEY TO IMPROVE PERFORMANCE
            var result = await GetRetryPolicy().ExecuteAsync(async () =>
            {
                var request = new HttpRequestMessage(HttpMethod.Get, url.ToUri());
                var response = await httpClient.SendAsync(request);
                response.EnsureSuccessStatusCode();
                var responseString = await response.Content.ReadAsStringAsync();

                var keySet = new JsonWebKeySet(responseString);
                var signingKey = keySet.GetSigningKeys().FirstOrDefault();

                var handler = new JwtSecurityTokenHandler();
                var result = await handler.ValidateTokenAsync(accessToken, new TokenValidationParameters
                {
                    IssuerSigningKey = signingKey,
                    ValidIssuer = authority,
                    ValidateIssuer = true,
                    ValidateAudience = false,
                    ValidateIssuerSigningKey = true,
                    ValidateLifetime = true
                });

                return result.IsValid;
            });

            return result;
        }

        private async Task<string> GetAccessTokenAsync()
        {
            var keycloakToken = DjplKeycloakToken.Instance;
            if (keycloakToken.IsExpired())
                await LoginAsync();

            return keycloakToken.Token;
        }

        private AsyncRetryPolicy GetRetryPolicy()
        {
            return Policy
                .Handle<Exception>()
                .WaitAndRetryAsync(3, _ => TimeSpan.FromMilliseconds(500));
        }
    }
}