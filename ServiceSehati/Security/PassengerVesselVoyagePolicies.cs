using Microsoft.AspNetCore.Authorization;
using MicrovacWebCore.Security;
using Model;
using Model.Constant;

namespace ServiceSehati.Security
{
    public static class PassengerVesselVoyagePolicies
    {
        public static void AddPolicies(AuthorizationOptions options)
        {

            options.AddPolicy(SehatiPrivilege.ReadPassengerVesselVoyage, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company
                }));
            });

            options.AddPolicy(SehatiPrivilege.ReadPassengerVesselVoyageInternal, policy =>
            {
                policy.Requirements.Add(new HasClaimsRequirement(new string[] {
                    SehatiRole.Administrator, SehatiRole.Company
                }));
            });

        }
    }
}
