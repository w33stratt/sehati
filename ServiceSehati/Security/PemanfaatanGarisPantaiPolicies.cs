using Microsoft.AspNetCore.Authorization;
using MicrovacWebCore.Security;
using Model;
using Model.Constant;

namespace ServiceSehati.Security
{
    public static class PemanfaatanGarisPantaiPolicies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {
            options.AddPolicy(SehatiPrivilege.ReadPemanfaatanGarisPantai, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator,
                    SehatiRole.Company,
                    SehatiRole.PortAuthorityHead,                    
                    SehatiRole.PemanfaatanGarisPantaiEvaluator,
                    SehatiRole.PemanfaatanGarisPantaiCoordinator,
                    SehatiRole.PemanfaatanGarisPantaiKasubdit,
                    SehatiRole.PemanfaatanGarisPantaiDirektur,
                    SehatiRole.KabagHukumHubla,
                    SehatiRole.DirjenHubla                    
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPemanfaatanGarisPantaiInternal, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator,
                    SehatiRole.PortAuthorityHead,
                    SehatiRole.PemanfaatanGarisPantaiEvaluator,
                    SehatiRole.PemanfaatanGarisPantaiCoordinator,                    
                    SehatiRole.PemanfaatanGarisPantaiKasubdit,
                    SehatiRole.PemanfaatanGarisPantaiDirektur,
                    SehatiRole.KabagHukumHubla,
                    SehatiRole.DirjenHubla,                    
                }));
            });

            options.AddPolicy(SehatiRole.PemanfaatanGarisPantaiEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.PemanfaatanGarisPantaiEvaluator
                }));
            });

            options.AddPolicy(SehatiRole.PemanfaatanGarisPantaiCoordinator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.PemanfaatanGarisPantaiCoordinator
                }));
            });

            options.AddPolicy(SehatiRole.PemanfaatanGarisPantaiKasubdit, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.PemanfaatanGarisPantaiKasubdit
                }));
            });

            options.AddPolicy(SehatiRole.PemanfaatanGarisPantaiDirektur, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.PemanfaatanGarisPantaiDirektur
                }));
            });
        }
    }
}
