using Microsoft.AspNetCore.Authorization;
using MicrovacWebCore.Security;
using Model;
using Model.Constant;

namespace ServiceSehati.Security
{
    public static class EblankoPolicies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {

            options.AddPolicy(SehatiPrivilege.ReadEblanko, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.EblankoOperator, SehatiRole.EblankoTreasurer
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadEblankoInternal, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.EblankoOperator, SehatiRole.EblankoTreasurer
                }));
            });

            options.AddPolicy(SehatiRole.EblankoOperator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.EblankoOperator
                }));
            });

            options.AddPolicy(SehatiRole.EblankoTreasurer, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.EblankoTreasurer
                }));
            });            
        }
    }
}
