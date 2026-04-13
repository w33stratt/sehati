using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using MicrovacWebCore.Security;
using Model;
using Model.Constant;

namespace ServiceSehati.Security
{
    public static class Policies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {
            options.AddPolicy("Bearer", policy =>
            {
                policy.AddAuthenticationSchemes(JwtBearerDefaults.AuthenticationScheme);
                policy.RequireAuthenticatedUser();
            });

            options.AddPolicy("ExceptCompany", policy =>
            {
                policy.Requirements.Add(new ExceptClaimsRequirement(new string[] { SehatiRole.Company }));
            });

            options.AddPolicy(SehatiRole.Administrator, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator }));
            });

            options.AddPolicy(SehatiRole.Company, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.Company }));
            });

            options.AddPolicy(SehatiRole.PortAuthorityHead, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.PortAuthorityHead }));
            });

            options.AddPolicy(SehatiRole.NavigationDistrictHead, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.NavigationDistrictHead }));
            });

            options.AddPolicy(SehatiRole.KabagHukumHubla, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.NavigationDistrictHead, SehatiRole.KabagHukumHubla }));
            });

            options.AddPolicy(SehatiRole.SesditHubla, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.NavigationDistrictHead, SehatiRole.SesditHubla }));
            });

            options.AddPolicy(SehatiRole.DirjenHubla, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] { SehatiRole.Administrator, SehatiRole.NavigationDistrictHead, SehatiRole.DirjenHubla }));
            });

            options.AddPolicy(SehatiPrivilege.ReadCompany, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.PortAuthorityHead, SehatiRole.NavigationDistrictHead, SehatiRole.EblankoOperator, SehatiRole.EblankoTreasurer
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadRegion, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.PortAuthorityHead, SehatiRole.NavigationDistrictHead,
                    SehatiRole.KerjaKerukEvaluator, SehatiRole.KerjaKerukReklamasiEvaluator, SehatiRole.KerjaReklamasiEvaluator,
                    SehatiRole.PerpanjanganKerjaKerukEvaluator, SehatiRole.PerpanjanganKerjaReklamasiEvaluator, SehatiRole.PerpanjanganKerjaKerukReklamasiEvaluator,
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadKbli, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company, SehatiRole.PortAuthorityHead, SehatiRole.NavigationDistrictHead,
                }));
            });

            // TODO: INSERT ROLE PER LAYANAN YANG PERLU EMPLOYEE
            options.AddPolicy(SehatiPrivilege.ReadEmployee, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.PortAuthorityHead, SehatiRole.NavigationDistrictHead,
                    SehatiRole.TersusKasi, SehatiRole.TuksKasi, SehatiRole.SiukakKasi, SehatiRole.PemanfaatanGarisPantaiCoordinator,
                    SehatiRole.KerjaKerukCoordinator, SehatiRole.KerjaKerukReklamasiCoordinator, SehatiRole.KerjaReklamasiCoordinator,
                    SehatiRole.PerpanjanganKerjaKerukCoordinator, SehatiRole.PerpanjanganKerjaReklamasiCoordinator, SehatiRole.PerpanjanganKerjaKerukReklamasiCoordinator,
                    SehatiRole.SalvageCoordinator, SehatiRole.SuttCoordinator, SehatiRole.RsoCoordinator,
                    SehatiRole.PembangunanInstalasiPerairanCoordinator, SehatiRole.PemanfaatanInstalasiPerairanCoordinator, SehatiRole.PembongkaranInstalasiPerairanCoordinator
                }));
            });

            // TODO: INSERT ROLE PER LAYANAN YANG PERLU UNAVAILABLE USER
            options.AddPolicy(SehatiPrivilege.ReadUnavailableUser, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.PortAuthorityHead, SehatiRole.NavigationDistrictHead,
                    SehatiRole.TersusKasi, SehatiRole.TuksKasi, SehatiRole.SiukakKasi, SehatiRole.PemanfaatanGarisPantaiCoordinator,
                    SehatiRole.KerjaKerukCoordinator, SehatiRole.KerjaKerukReklamasiCoordinator, SehatiRole.KerjaReklamasiCoordinator,
                    SehatiRole.PerpanjanganKerjaKerukCoordinator, SehatiRole.PerpanjanganKerjaReklamasiCoordinator, SehatiRole.PerpanjanganKerjaKerukReklamasiCoordinator,
                    SehatiRole.SalvageCoordinator, SehatiRole.SuttCoordinator, SehatiRole.RsoCoordinator,
                    SehatiRole.PembangunanInstalasiPerairanCoordinator, SehatiRole.PemanfaatanInstalasiPerairanCoordinator, SehatiRole.PembongkaranInstalasiPerairanCoordinator
                }));
            });
        }
    }
}
