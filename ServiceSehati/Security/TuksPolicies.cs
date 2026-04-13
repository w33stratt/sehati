using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Constant;
using ServiceSehati.Helpers;
using MicrovacWebCore.Security;

namespace ServiceSehati.Security
{
    public static class TuksPolicies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {

            options.AddPolicy(SehatiPrivilege.ReadBeritaAcaraTuks, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.PortAuthorityHead, SehatiRole.NavigationDistrictHead
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPembangunanTuks, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.TuksPembangunanEvaluator, SehatiRole.TuksKasi,
                    SehatiRole.TuksKasubdit, SehatiRole.TuksDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPengembanganTuks, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.TuksPengembanganEvaluator, SehatiRole.TuksKasi,
                    SehatiRole.TuksKasubdit, SehatiRole.TuksDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPengoperasianTuks, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.TuksPengoperasianEvaluator, SehatiRole.TuksKasi,
                    SehatiRole.TuksKasubdit, SehatiRole.TuksDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPerpanjanganPengoperasianTuks, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.TuksPerpanjanganPengoperasianEvaluator, SehatiRole.TuksKasi,
                    SehatiRole.TuksKasubdit, SehatiRole.TuksDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPerpanjanganPembangunanTuks, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.TuksPerpanjanganPembangunanEvaluator, SehatiRole.TuksKasi,
                    SehatiRole.TuksKasubdit, SehatiRole.TuksDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPerpanjanganPengembanganTuks, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.TuksPerpanjanganPengembanganEvaluator, SehatiRole.TuksKasi,
                    SehatiRole.TuksKasubdit, SehatiRole.TuksDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPenyesuaianTuks, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.TuksPenyesuaianEvaluator, SehatiRole.TuksKasi,
                    SehatiRole.TuksKasubdit, SehatiRole.TuksDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadTuks, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.PortAuthorityHead, SehatiRole.NavigationDistrictHead,
                    SehatiRole.TuksPembangunanEvaluator, SehatiRole.TuksPengembanganEvaluator, SehatiRole.TuksPengoperasianEvaluator, SehatiRole.TuksPenyesuaianEvaluator, SehatiRole.TuksPerpanjanganPengoperasianEvaluator,
                    SehatiRole.TuksKasi, SehatiRole.TuksKasubdit, SehatiRole.TuksDirektur, SehatiRole.KabagHukumHubla, SehatiRole.SesditHubla, SehatiRole.DirjenHubla
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadTuksTemporary, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.PortAuthorityHead, SehatiRole.NavigationDistrictHead
                }));
            });

            options.AddPolicy(SehatiRole.TuksKasi, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TuksKasi }));
            });

            options.AddPolicy(SehatiRole.TuksKasubdit, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TuksKasubdit }));
            });

            options.AddPolicy(SehatiRole.TuksDirektur, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TuksDirektur }));
            });

            options.AddPolicy(SehatiRole.TuksPembangunanEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TuksPembangunanEvaluator }));
            });

            options.AddPolicy(SehatiRole.TuksPengembanganEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TuksPengembanganEvaluator }));
            });

            options.AddPolicy(SehatiRole.TuksPengoperasianEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TuksPengoperasianEvaluator }));
            });

            options.AddPolicy(SehatiRole.TuksPenyesuaianEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TuksPenyesuaianEvaluator }));
            });

            options.AddPolicy(SehatiRole.TuksPerpanjanganPengoperasianEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TuksPerpanjanganPengoperasianEvaluator }));
            });

            options.AddPolicy(SehatiRole.TuksPerpanjanganPembangunanEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TuksPerpanjanganPembangunanEvaluator }));
            });


            options.AddPolicy(SehatiRole.TuksPerpanjanganPengembanganEvaluator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.TuksPerpanjanganPengembanganEvaluator }));
            });
        }
    }
}
