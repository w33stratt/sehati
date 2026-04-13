using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using MicrovacWebCore.Security;
using Model;

namespace ServicePortal.Security
{
    public static class Policies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {
            options.AddPolicy("Bearer", policy =>
            {
                policy.AddAuthenticationSchemes(JwtBearerDefaults.AuthenticationScheme);
                policy.RequireAuthenticatedUser();
            });

            options.AddPolicy(SehatiRole.Administrator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator }));
            });

            options.AddPolicy(SehatiRole.AdministratorPortal, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.AdministratorPortal }));
            });

            options.AddPolicy("ExceptCompany", policy =>
            {
                policy.Requirements.Add(new ExceptClaimsRequirement(new string[] { SehatiRole.Company }));
            });
        }
    }
}
