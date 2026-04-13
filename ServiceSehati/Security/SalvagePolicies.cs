using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Constant;
using ServiceSehati.Helpers;
using MicrovacWebCore.Security;

namespace ServiceSehati.Security
{
    public static class SalvagePolicies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {

            options.AddPolicy(SehatiPrivilege.ReadSalvage, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.SalvageEvaluator, SehatiRole.SalvageCoordinator, 
                    SehatiRole.SalvageKasubdit, SehatiRole.SalvageDirektur
                }));
            });

            options.AddPolicy(SehatiRole.SalvageCoordinator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.SalvageCoordinator }));
            });

            options.AddPolicy(SehatiRole.SalvageKasubdit, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.SalvageKasubdit }));
            });

            options.AddPolicy(SehatiRole.SalvageDirektur, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.SalvageDirektur }));
            });

            options.AddPolicy(SehatiRole.SalvageEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.SalvageEvaluator }));
            });

        }
    }
}
