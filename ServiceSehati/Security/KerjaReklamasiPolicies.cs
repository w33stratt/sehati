using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Constant;
using ServiceSehati.Helpers;
using MicrovacWebCore.Security;

namespace ServiceSehati.Security
{
    public static class KerjaReklamasiPolicies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {

            options.AddPolicy(SehatiPrivilege.ReadKerjaReklamasi, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.KerjaReklamasiEvaluator, SehatiRole.KerjaReklamasiCoordinator, 
                    SehatiRole.KerjaReklamasiKasubdit, SehatiRole.KerjaReklamasiDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiRole.KerjaReklamasiCoordinator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.KerjaReklamasiCoordinator }));
            });

            options.AddPolicy(SehatiRole.KerjaReklamasiKasubdit, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.KerjaReklamasiKasubdit }));
            });

            options.AddPolicy(SehatiRole.KerjaReklamasiDirektur, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.KerjaReklamasiDirektur }));
            });

            options.AddPolicy(SehatiRole.KerjaReklamasiEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.KerjaReklamasiEvaluator }));
            });


            // perpanjangan
            #region perpanjangan

            options.AddPolicy(SehatiPrivilege.ReadPerpanjanganKerjaReklamasi, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.PerpanjanganKerjaReklamasiEvaluator, SehatiRole.PerpanjanganKerjaReklamasiCoordinator,
                    SehatiRole.PerpanjanganKerjaReklamasiKasubdit, SehatiRole.PerpanjanganKerjaReklamasiDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiRole.PerpanjanganKerjaReklamasiCoordinator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PerpanjanganKerjaReklamasiCoordinator }));
            });

            options.AddPolicy(SehatiRole.PerpanjanganKerjaReklamasiKasubdit, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PerpanjanganKerjaReklamasiKasubdit }));
            });

            options.AddPolicy(SehatiRole.PerpanjanganKerjaReklamasiDirektur, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PerpanjanganKerjaReklamasiDirektur }));
            });

            options.AddPolicy(SehatiRole.PerpanjanganKerjaReklamasiEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PerpanjanganKerjaReklamasiEvaluator }));
            });

            #endregion
        }
    }
}
