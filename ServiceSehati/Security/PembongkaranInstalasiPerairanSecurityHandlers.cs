using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Layanan.PembongkaranInstalasiPerairan;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ServiceSehati.Security
{
    // PEMBONGKARAN INSTALASI PERAIRAN SECURITY
    public class ManagePembongkaranInstalasiPerairanRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePembongkaranInstalasiPerairanInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePembongkaranInstalasiPerairanHandler<T> : AuthorizationHandler<T, PembongkaranInstalasiPerairan> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PembongkaranInstalasiPerairan resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);

            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PembongkaranInstalasiPerairanDirektur);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PembongkaranInstalasiPerairanKasubdit);
            var isCoordinator = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PembongkaranInstalasiPerairanCoordinator);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isCoordinator || isSesdit || isKabagHukum || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePembongkaranInstalasiPerairanHandler : ManagePembongkaranInstalasiPerairanHandler<ManagePembongkaranInstalasiPerairanRequirement> { }
    public class ManagePembongkaranInstalasiPerairanInternalHandler : ManagePembongkaranInstalasiPerairanHandler<ManagePembongkaranInstalasiPerairanInternalRequirement > { }
}
