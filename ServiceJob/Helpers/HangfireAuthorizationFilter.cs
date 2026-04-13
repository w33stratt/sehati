using Hangfire.Dashboard;
using Microsoft.AspNetCore.Authorization;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;

namespace ServiceJob.Helpers
{
    public class HangfireAuthorizationFilter : IDashboardAuthorizationFilter
    {
        private string policyName;
        private TokenValidationParameters tokenValidationParameters;

        public HangfireAuthorizationFilter(TokenValidationParameters tokenValidationParameters, string policyName)
        {
            this.tokenValidationParameters = tokenValidationParameters;
            this.policyName = policyName;
        }

        public bool Authorize(DashboardContext context)
        {
            var httpContext = context.GetHttpContext();

            if (!httpContext.Request.Cookies.ContainsKey("accessToken"))
                return false;

            var accessToken = httpContext.Request.Cookies["accessToken"];
            SecurityToken validatedToken = null;
            JwtSecurityTokenHandler tokenHandler = new JwtSecurityTokenHandler();
            var claimsPrincipal = tokenHandler.ValidateToken(accessToken, tokenValidationParameters, out validatedToken);
            
            var authService = httpContext.RequestServices.GetRequiredService<IAuthorizationService>();            
            return authService.AuthorizeAsync(claimsPrincipal, this.policyName).ConfigureAwait(false).GetAwaiter().GetResult().Succeeded;
        }
    }
}
