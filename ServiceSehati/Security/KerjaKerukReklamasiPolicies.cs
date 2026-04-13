using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Constant;
using ServiceSehati.Helpers;
using MicrovacWebCore.Security;

namespace ServiceSehati.Security
{
    public static class KerjaKerukReklamasiPolicies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {

            options.AddPolicy(SehatiPrivilege.ReadKerjaKerukReklamasi, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.KerjaKerukReklamasiEvaluator, SehatiRole.KerjaKerukReklamasiCoordinator, 
                    SehatiRole.KerjaKerukReklamasiKasubdit, SehatiRole.KerjaKerukReklamasiDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiRole.KerjaKerukReklamasiCoordinator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.KerjaKerukReklamasiCoordinator }));
            });

            options.AddPolicy(SehatiRole.KerjaKerukReklamasiKasubdit, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.KerjaKerukReklamasiKasubdit }));
            });

            options.AddPolicy(SehatiRole.KerjaKerukReklamasiDirektur, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.KerjaKerukReklamasiDirektur }));
            });

            options.AddPolicy(SehatiRole.KerjaKerukReklamasiEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.KerjaKerukReklamasiEvaluator }));
            });


            // perpanjangan
            #region perpanjangan
            options.AddPolicy(SehatiPrivilege.ReadPerpanjanganKerjaKerukReklamasi, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.PerpanjanganKerjaKerukReklamasiEvaluator, SehatiRole.PerpanjanganKerjaKerukReklamasiCoordinator,
                    SehatiRole.PerpanjanganKerjaKerukReklamasiKasubdit, SehatiRole.PerpanjanganKerjaKerukReklamasiDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiRole.PerpanjanganKerjaKerukReklamasiCoordinator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PerpanjanganKerjaKerukReklamasiCoordinator }));
            });

            options.AddPolicy(SehatiRole.PerpanjanganKerjaKerukReklamasiKasubdit, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PerpanjanganKerjaKerukReklamasiKasubdit }));
            });

            options.AddPolicy(SehatiRole.PerpanjanganKerjaKerukReklamasiDirektur, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PerpanjanganKerjaKerukReklamasiDirektur }));
            });

            options.AddPolicy(SehatiRole.PerpanjanganKerjaKerukReklamasiEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PerpanjanganKerjaKerukReklamasiEvaluator }));
            });
            #endregion perpanjangan
        }
    }
}
