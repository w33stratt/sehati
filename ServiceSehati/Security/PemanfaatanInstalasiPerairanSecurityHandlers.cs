using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Layanan.PemanfaatanInstalasiPerairan;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ServiceSehati.Security
{
    // PERPANJANGAN JANGKA WAKTU PEMANFAATAN INSTALASI PERAIRAN SECURITY
    public class ManagePemanfaatanInstalasiPerairanRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePemanfaatanInstalasiPerairanInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePemanfaatanInstalasiPerairanHandler<T> : AuthorizationHandler<T, PemanfaatanInstalasiPerairan> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PemanfaatanInstalasiPerairan resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);

            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PemanfaatanInstalasiPerairanDirektur);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PemanfaatanInstalasiPerairanKasubdit);
            var isCoordinator = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PemanfaatanInstalasiPerairanCoordinator);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isCoordinator || isSesdit || isKabagHukum || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePemanfaatanInstalasiPerairanHandler : ManagePemanfaatanInstalasiPerairanHandler<ManagePemanfaatanInstalasiPerairanRequirement> { }
    public class ManagePemanfaatanInstalasiPerairanInternalHandler : ManagePemanfaatanInstalasiPerairanHandler<ManagePemanfaatanInstalasiPerairanInternalRequirement > { }
}
