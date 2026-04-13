using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Model;
using ServiceExternal.Helpers;

namespace ServiceExternal.Security
{
    public static class Policies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {
            options.AddPolicy("Bearer", policy =>
            {
                policy.AddAuthenticationSchemes(JwtBearerDefaults.AuthenticationScheme);
                policy.RequireAuthenticatedUser().Build();
            });

            options.AddPolicy("Administrator", policy =>
            {
                policy.AddAuthenticationSchemes(JwtBearerDefaults.AuthenticationScheme);
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator }));
            });
        }
    }
}
