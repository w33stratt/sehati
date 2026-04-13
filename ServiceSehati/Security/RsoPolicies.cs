using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Constant;
using ServiceSehati.Helpers;
using MicrovacWebCore.Security;

namespace ServiceSehati.Security
{
    public static class RsoPolicies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {

            options.AddPolicy(SehatiPrivilege.ReadRso, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator,
                    SehatiRole.Company,
                    SehatiRole.RsoEvaluator,
                    SehatiRole.RsoCoordinator,                    
                    SehatiRole.RsoKasubdit,
                    SehatiRole.RsoDirektur,                    
                    SehatiRole.KabagHukumHubla,
                    SehatiRole.SesditHubla,
                    SehatiRole.DirjenHubla,
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadRsoInternal, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator,
                    SehatiRole.RsoEvaluator,
                    SehatiRole.RsoCoordinator,
                    SehatiRole.RsoKasubdit,
                    SehatiRole.RsoDirektur,                    
                    SehatiRole.KabagHukumHubla,
                    SehatiRole.SesditHubla,
                    SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiRole.RsoEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.RsoEvaluator
                }));
            });

            options.AddPolicy(SehatiRole.RsoCoordinator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.RsoCoordinator
                }));
            });

            options.AddPolicy(SehatiRole.RsoKasubdit, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.RsoKasubdit
                }));
            });

            options.AddPolicy(SehatiRole.RsoDirektur, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.RsoDirektur
                }));
            });
        }
    }
}
