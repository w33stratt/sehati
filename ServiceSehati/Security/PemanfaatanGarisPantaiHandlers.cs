using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Layanan.PemanfaatanGarisPantai;
using System;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ServiceSehati.Security
{
    // PEMANFAATAN GARIS PANTAI SECURITY
    public class ManagePemanfaatanGarisPantaiRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePemanfaatanGarisPantaiInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePemanfaatanGarisPantaiHandler<T> : AuthorizationHandler<T, PemanfaatanGarisPantai> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PemanfaatanGarisPantai resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isKSOP = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);
            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PemanfaatanGarisPantaiDirektur);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PemanfaatanGarisPantaiKasubdit);
            var isCoordinator = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PemanfaatanGarisPantaiCoordinator);
            var isEvaluator = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PemanfaatanGarisPantaiEvaluator);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isKSOP || isDirjen || isKabagHukum || isKasubdit || isDirektur || isKasubdit || isCoordinator || isEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePemanfaatanGarisPantaiHandler : ManagePemanfaatanGarisPantaiHandler<ManagePemanfaatanGarisPantaiRequirement> { }
    public class ManagePemanfaatanGarisPantaiInternalHandler : ManagePemanfaatanGarisPantaiHandler<ManagePemanfaatanGarisPantaiInternalRequirement> { }
}
