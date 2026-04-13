using Microsoft.AspNetCore.Authentication;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Text.Encodings.Web;
using System.Threading.Tasks;

namespace MicrovacWebCore.Security
{
    public class ApiKeyAuthenticationHandler : AuthenticationHandler<ApiKeyAuthenticationOptions>
    {
        private const string ApiKeyName = "X-API-KEY";
        private const string ApiKeyUser = "ApiKeyUser";

        public ApiKeyAuthenticationHandler(
            IOptionsMonitor<ApiKeyAuthenticationOptions> options,
            ILoggerFactory logger,
            UrlEncoder encoder
        ) : base(options, logger, encoder)
        {
        }

        protected override Task<AuthenticateResult> HandleAuthenticateAsync()
        {            
            var defaultIdentityClaims = new List<KeyValuePair<string, string>>
            {
                new(ClaimTypes.NameIdentifier, ApiKeyUser),
                new(ClaimTypes.Role, ApiKeyUser)
            };

            Dictionary<string, List<KeyValuePair<string, string>>> allowedApiKeys = [];            
            allowedApiKeys.Add(Options.ApiKey, defaultIdentityClaims);

            foreach (var apiKeyIdentity in Options.ApiKeyIdentities)
            {
                if (string.IsNullOrEmpty(apiKeyIdentity.ApiKey) || apiKeyIdentity.Claims == null || apiKeyIdentity.Claims.Count == 0)
                    continue;

                var apiKeyIdentityClaims = apiKeyIdentity.Claims.Select(e => new KeyValuePair<string, string>(e[0], e[1])).ToList();
                allowedApiKeys.Add(apiKeyIdentity.ApiKey, apiKeyIdentityClaims);
            }

            if (!Request.Headers.TryGetValue(ApiKeyName, out var apiKeyValues))
            {
                return Task.FromResult(AuthenticateResult.Fail("Api key was not provided"));
            }

            var providedApiKey = apiKeyValues.FirstOrDefault();
            if (string.IsNullOrEmpty(providedApiKey) || !allowedApiKeys.TryGetValue(providedApiKey, out var selectedApiKeyIdentity))
            {
                return Task.FromResult(AuthenticateResult.Fail("Unauthorized client"));
            }

            var claims = selectedApiKeyIdentity.Select(kvp => new Claim(kvp.Key, kvp.Value)).ToList();
            var identity = new ClaimsIdentity(claims, Scheme.Name);
            var principal = new ClaimsPrincipal(identity);
            var ticket = new AuthenticationTicket(principal, Scheme.Name);

            return Task.FromResult(AuthenticateResult.Success(ticket));
        }
    }
}
