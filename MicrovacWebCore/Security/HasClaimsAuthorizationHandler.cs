using Microsoft.AspNetCore.Authorization;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace MicrovacWebCore.Security
{
    public class HasClaimsRequirement : IAuthorizationRequirement
    {
        public IEnumerable<Claim> Claims { get; private set; }

        public HasClaimsRequirement(Claim claim)
        {
            Claims = new List<Claim>() { claim };
        }

        public HasClaimsRequirement(Claim[] claims)
        {
            Claims = claims;
        }

        public HasClaimsRequirement(string[] roleClaims)
        {
            Claims = roleClaims.Select(role => new Claim(ClaimTypes.Role, role));
        }
    }

    public class HasClaimsAuthorizationHandler : AuthorizationHandler<HasClaimsRequirement>
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, HasClaimsRequirement requirement)
        {
            foreach (var claim in requirement.Claims)
            {
                if (context.User.HasClaim(c => c.Type == claim.Type && c.Value == claim.Value))
                {
                    context.Succeed(requirement);
                    break;
                }
            }

            return Task.CompletedTask;
        }
    }
}
