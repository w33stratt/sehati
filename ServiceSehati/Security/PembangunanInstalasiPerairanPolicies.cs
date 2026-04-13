using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Constant;
using ServiceSehati.Helpers;
using MicrovacWebCore.Security;

namespace ServiceSehati.Security
{
    public static class PembangunanInstalasiPerairanPolicies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {

            options.AddPolicy(SehatiPrivilege.ReadPembangunanInstalasiPerairan, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.PembangunanInstalasiPerairanEvaluator, SehatiRole.PembangunanInstalasiPerairanCoordinator, 
                    SehatiRole.PembangunanInstalasiPerairanKasubdit, SehatiRole.PembangunanInstalasiPerairanDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiRole.PembangunanInstalasiPerairanCoordinator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PembangunanInstalasiPerairanCoordinator }));
            });

            options.AddPolicy(SehatiRole.PembangunanInstalasiPerairanKasubdit, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PembangunanInstalasiPerairanKasubdit }));
            });

            options.AddPolicy(SehatiRole.PembangunanInstalasiPerairanDirektur, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PembangunanInstalasiPerairanDirektur }));
            });

            options.AddPolicy(SehatiRole.PembangunanInstalasiPerairanEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PembangunanInstalasiPerairanEvaluator }));
            });

        }
    }
}
