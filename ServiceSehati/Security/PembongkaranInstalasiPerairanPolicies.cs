using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Constant;
using ServiceSehati.Helpers;
using MicrovacWebCore.Security;

namespace ServiceSehati.Security
{
    public static class PembongkaranInstalasiPerairanPolicies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {

            options.AddPolicy(SehatiPrivilege.ReadPembongkaranInstalasiPerairan, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.PembongkaranInstalasiPerairanEvaluator, SehatiRole.PembongkaranInstalasiPerairanCoordinator, 
                    SehatiRole.PembongkaranInstalasiPerairanKasubdit, SehatiRole.PembongkaranInstalasiPerairanDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiRole.PembongkaranInstalasiPerairanCoordinator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PembongkaranInstalasiPerairanCoordinator }));
            });

            options.AddPolicy(SehatiRole.PembongkaranInstalasiPerairanKasubdit, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PembongkaranInstalasiPerairanKasubdit }));
            });

            options.AddPolicy(SehatiRole.PembongkaranInstalasiPerairanDirektur, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PembongkaranInstalasiPerairanDirektur }));
            });

            options.AddPolicy(SehatiRole.PembongkaranInstalasiPerairanEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PembongkaranInstalasiPerairanEvaluator }));
            });

        }
    }
}
