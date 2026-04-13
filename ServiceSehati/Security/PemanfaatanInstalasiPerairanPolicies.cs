using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Constant;
using ServiceSehati.Helpers;
using MicrovacWebCore.Security;

namespace ServiceSehati.Security
{
    public static class PemanfaatanInstalasiPerairanPolicies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {

            options.AddPolicy(SehatiPrivilege.ReadPemanfaatanInstalasiPerairan, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.PemanfaatanInstalasiPerairanEvaluator, SehatiRole.PemanfaatanInstalasiPerairanCoordinator, 
                    SehatiRole.PemanfaatanInstalasiPerairanKasubdit, SehatiRole.PemanfaatanInstalasiPerairanDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiRole.PemanfaatanInstalasiPerairanCoordinator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PemanfaatanInstalasiPerairanCoordinator }));
            });

            options.AddPolicy(SehatiRole.PemanfaatanInstalasiPerairanKasubdit, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PemanfaatanInstalasiPerairanKasubdit }));
            });

            options.AddPolicy(SehatiRole.PemanfaatanInstalasiPerairanDirektur, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PemanfaatanInstalasiPerairanDirektur }));
            });

            options.AddPolicy(SehatiRole.PemanfaatanInstalasiPerairanEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PemanfaatanInstalasiPerairanEvaluator }));
            });

        }
    }
}
