using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Layanan.EBLANKO;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ServiceSehati.Security
{
    public class ManageEblankoRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageEblankoInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageEblankoHandler<T> : AuthorizationHandler<T, Eblanko> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, Eblanko resource)
        {
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isOperator = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.EblankoOperator);
            var isTreasurer = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.EblankoTreasurer);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isTreasurer || isOperator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageEblankoHandler : ManageEblankoHandler<ManageEblankoRequirement> { }
    public class ManageEblankoInternalHandler : ManageEblankoHandler<ManageEblankoInternalRequirement> { }
}
