using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Layanan.PembangunanInstalasiPerairan;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ServiceSehati.Security
{
    // PEMBANGUNAN INSTALASI PERAIRAN SECURITY
    public class ManagePembangunanInstalasiPerairanRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePembangunanInstalasiPerairanInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePembangunanInstalasiPerairanHandler<T> : AuthorizationHandler<T, PembangunanInstalasiPerairan> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PembangunanInstalasiPerairan resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);

            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PembangunanInstalasiPerairanDirektur);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PembangunanInstalasiPerairanKasubdit);
            var isCoordinator = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PembangunanInstalasiPerairanCoordinator);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isCoordinator || isSesdit || isKabagHukum || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePembangunanInstalasiPerairanHandler : ManagePembangunanInstalasiPerairanHandler<ManagePembangunanInstalasiPerairanRequirement> { }
    public class ManagePembangunanInstalasiPerairanInternalHandler : ManagePembangunanInstalasiPerairanHandler<ManagePembangunanInstalasiPerairanInternalRequirement > { }
}
