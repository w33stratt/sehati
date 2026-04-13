using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Constant;
using ServiceSehati.Helpers;
using MicrovacWebCore.Security;

namespace ServiceSehati.Security
{
    public static class KerjaKerukPolicies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {

            options.AddPolicy(SehatiPrivilege.ReadKerjaKeruk, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.KerjaKerukEvaluator, SehatiRole.KerjaKerukCoordinator, 
                    SehatiRole.KerjaKerukKasubdit, SehatiRole.KerjaKerukDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiRole.KerjaKerukCoordinator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.KerjaKerukCoordinator }));
            });

            options.AddPolicy(SehatiRole.KerjaKerukKasubdit, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.KerjaKerukKasubdit }));
            });

            options.AddPolicy(SehatiRole.KerjaKerukDirektur, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.KerjaKerukDirektur }));
            });

            options.AddPolicy(SehatiRole.KerjaKerukEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.KerjaKerukEvaluator }));
            });


            // perpanjangan
            #region perpanjangan

            options.AddPolicy(SehatiPrivilege.ReadPerpanjanganKerjaKeruk, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.PerpanjanganKerjaKerukEvaluator, SehatiRole.PerpanjanganKerjaKerukCoordinator,
                    SehatiRole.PerpanjanganKerjaKerukKasubdit, SehatiRole.PerpanjanganKerjaKerukDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiRole.PerpanjanganKerjaKerukCoordinator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PerpanjanganKerjaKerukCoordinator }));
            });

            options.AddPolicy(SehatiRole.PerpanjanganKerjaKerukKasubdit, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PerpanjanganKerjaKerukKasubdit }));
            });

            options.AddPolicy(SehatiRole.PerpanjanganKerjaKerukDirektur, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PerpanjanganKerjaKerukDirektur }));
            });

            options.AddPolicy(SehatiRole.PerpanjanganKerjaKerukEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PerpanjanganKerjaKerukEvaluator }));
            });
            #endregion perpanjangan

        }
    }
}
