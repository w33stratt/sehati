using Microsoft.AspNetCore.Authorization;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace MicrovacWebCore.Security
{
    public class ExceptClaimsRequirement : IAuthorizationRequirement
    {
        public IEnumerable<Claim> Claims { get; private set; }

        public ExceptClaimsRequirement(Claim claim)
        {
            Claims = new List<Claim>() { claim };
        }

        public ExceptClaimsRequirement(Claim[] claims)
        {
            Claims = claims;
        }

        public ExceptClaimsRequirement(string[] roleClaims)
        {
            Claims = roleClaims.Select(role => new Claim(ClaimTypes.Role, role));
        }
    }

    public class ExceptClaimsAuthorizationHandler : AuthorizationHandler<ExceptClaimsRequirement>
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, ExceptClaimsRequirement requirement)
        {
            var isSucceed = true;

            foreach (var claim in requirement.Claims)
            {
                if (context.User.HasClaim(c => c.Type == claim.Type && c.Value == claim.Value))
                {
                    isSucceed = false;                    
                    break;
                }
            }

            if (isSucceed)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }
}
