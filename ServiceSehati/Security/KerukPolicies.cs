using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Constant;
using ServiceSehati.Helpers;
using MicrovacWebCore.Security;

namespace ServiceSehati.Security;

public static class KerukPolicies
{
    public static void AddPolicies(AuthorizationOptions options)
    {
        options.AddPolicy(SehatiPrivilege.ReadKerjaKeruk, policy =>
        {
            policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                SehatiRole.Administrator, SehatiRole.Company, SehatiRole.KerjaKerukCoordinator, SehatiRole.KerjaKerukDirektur,
                SehatiRole.KerjaKerukEvaluator, SehatiRole.KerjaKerukKasubdit, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla,
                SehatiRole.DirjenHubla
            }));
        });

        options.AddPolicy(SehatiRole.KerjaKerukCoordinator, policy =>
        {
            policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                SehatiRole.Administrator, SehatiRole.KerjaKerukCoordinator
            }));
        });

        options.AddPolicy(SehatiRole.KerjaKerukDirektur, policy =>
        {
            policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                SehatiRole.Administrator, SehatiRole.KerjaKerukDirektur
            }));
        });

        options.AddPolicy(SehatiRole.KerjaKerukEvaluator, policy =>
        {
            policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                SehatiRole.Administrator, SehatiRole.KerjaKerukEvaluator
            }));
        });

        options.AddPolicy(SehatiRole.KerjaKerukKasubdit, policy =>
        {
            policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                SehatiRole.Administrator, SehatiRole.KerjaKerukKasubdit
            }));
        });
    }
}
