using Microsoft.AspNetCore.Authorization;
using Model;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ServiceSehati.Security
{
    public class ManagePassengerVesselVoyageHandler<T> : AuthorizationHandler<T, PassengerVesselVoyage> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PassengerVesselVoyage resource)
        {
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isCompany = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Company);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isCompany || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }
}
