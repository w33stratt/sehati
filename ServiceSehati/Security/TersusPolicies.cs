using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Constant;
using ServiceSehati.Helpers;
using MicrovacWebCore.Security;

namespace ServiceSehati.Security
{
    public static class TersusPolicies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {

            options.AddPolicy(SehatiPrivilege.ReadBeritaAcaraTersus, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.PortAuthorityHead, SehatiRole.NavigationDistrictHead
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPembangunanTersus, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.TersusPembangunanEvaluator, SehatiRole.TersusKasi, 
                    SehatiRole.TersusKasubdit, SehatiRole.TersusDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPengembanganTersus, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.TersusPengembanganEvaluator, SehatiRole.TersusKasi,
                    SehatiRole.TersusKasubdit, SehatiRole.TersusDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPengoperasianTersus, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.TersusPengoperasianEvaluator, SehatiRole.TersusKasi,
                    SehatiRole.TersusKasubdit, SehatiRole.TersusDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPerpanjanganPengoperasianTersus, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.TersusPerpanjanganPengoperasianEvaluator, SehatiRole.TersusKasi,
                    SehatiRole.TersusKasubdit, SehatiRole.TersusDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPerpanjanganPembangunanTersus, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.TersusPerpanjanganPembangunanEvaluator, SehatiRole.TersusKasi,
                    SehatiRole.TersusKasubdit, SehatiRole.TersusDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPerpanjanganPengembanganTersus, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.TersusPerpanjanganPengembanganEvaluator, SehatiRole.TersusKasi,
                    SehatiRole.TersusKasubdit, SehatiRole.TersusDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPenyesuaianTersus, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.TersusPenyesuaianEvaluator, SehatiRole.TersusKasi,
                    SehatiRole.TersusKasubdit, SehatiRole.TersusDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadTersus, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.PortAuthorityHead, SehatiRole.NavigationDistrictHead,
                    SehatiRole.TersusPembangunanEvaluator, SehatiRole.TersusPengembanganEvaluator, SehatiRole.TersusPengoperasianEvaluator, SehatiRole.TersusPenyesuaianEvaluator, SehatiRole.TersusPerpanjanganPengoperasianEvaluator,
                    SehatiRole.TersusKasi, SehatiRole.TersusKasubdit, SehatiRole.TersusDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadTersusTemporary, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.PortAuthorityHead, SehatiRole.NavigationDistrictHead
                }));
            });

            options.AddPolicy(SehatiRole.TersusKasi, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TersusKasi }));
            });

            options.AddPolicy(SehatiRole.TersusKasubdit, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TersusKasubdit }));
            });

            options.AddPolicy(SehatiRole.TersusDirektur, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TersusDirektur }));
            });

            options.AddPolicy(SehatiRole.TersusPembangunanEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TersusPembangunanEvaluator }));
            });

            options.AddPolicy(SehatiRole.TersusPengembanganEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TersusPengembanganEvaluator }));
            });

            options.AddPolicy(SehatiRole.TersusPengoperasianEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TersusPengoperasianEvaluator }));
            });

            options.AddPolicy(SehatiRole.TersusPenyesuaianEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TersusPenyesuaianEvaluator }));
            });

            options.AddPolicy(SehatiRole.TersusPerpanjanganPengoperasianEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TersusPerpanjanganPengoperasianEvaluator }));
            });

            options.AddPolicy(SehatiRole.TersusPerpanjanganPembangunanEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TersusPerpanjanganPembangunanEvaluator }));
            });


            options.AddPolicy(SehatiRole.TersusPerpanjanganPengembanganEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TersusPerpanjanganPengembanganEvaluator }));
            });
        }
    }
}
