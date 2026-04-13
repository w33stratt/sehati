using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Constant;
using ServiceSehati.Helpers;
using MicrovacWebCore.Security;

namespace ServiceSehati.Security
{
    public static class SiukakPolicies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {
            options.AddPolicy(SehatiPrivilege.ReadSiukak, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator,
                    SehatiRole.Company,
                    SehatiRole.SiukakPtsa,
                    SehatiRole.SiukakEvaluator,
                    SehatiRole.SiukakKasi,
                    SehatiRole.SiukakKasubdit,
                    SehatiRole.SiukakDirektur,
                    SehatiRole.KabagHukumHubla,                    
                    SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadSiukakInternal, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator,
                    SehatiRole.SiukakPtsa,
                    SehatiRole.SiukakEvaluator,
                    SehatiRole.SiukakKasi,
                    SehatiRole.SiukakKasubdit,
                    SehatiRole.SiukakDirektur,
                    SehatiRole.KabagHukumHubla,
                    SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiRole.SiukakPtsa, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.SiukakPtsa }));
            });

            options.AddPolicy(SehatiRole.SiukakEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.SiukakEvaluator }));
            });

            options.AddPolicy(SehatiRole.SiukakKasi, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.SiukakKasi }));
            });

            options.AddPolicy(SehatiRole.SiukakKasubdit, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.SiukakKasubdit }));
            });

            options.AddPolicy(SehatiRole.SiukakDirektur, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.SiukakDirektur }));
            });
        }

    }
}
