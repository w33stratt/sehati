using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Layanan.KerjaKeruk;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ServiceSehati.Security
{
    // KERJA KERUK SECURITY
    public class ManageKerjaKerukRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageKerjaKerukInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageKerjaKerukHandler<T> : AuthorizationHandler<T, KerjaKeruk> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, KerjaKeruk resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);

            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KerjaKerukDirektur);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KerjaKerukKasubdit);
            var isCoordinator = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KerjaKerukCoordinator);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isCoordinator || isSesdit || isKabagHukum || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageKerjaKerukHandler : ManageKerjaKerukHandler<ManageKerjaKerukRequirement> { }
    public class ManageKerjaKerukInternalHandler : ManageKerjaKerukHandler<ManageKerjaKerukInternalRequirement> { }


    // PERPANJANGAN KERJA KERUK SECURITY
    #region perpanjangan
    public class ManagePerpanjanganKerjaKerukRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePerpanjanganKerjaKerukInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePerpanjanganKerjaKerukHandler<T> : AuthorizationHandler<T, KerjaKeruk> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, KerjaKeruk resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);

            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PerpanjanganKerjaKerukDirektur);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PerpanjanganKerjaKerukKasubdit);
            var isCoordinator = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PerpanjanganKerjaKerukCoordinator);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isCoordinator || isSesdit || isKabagHukum || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePerpanjanganKerjaKerukHandler : ManagePerpanjanganKerjaKerukHandler<ManagePerpanjanganKerjaKerukRequirement> { }
    public class ManagePerpanjanganKerjaKerukInternalHandler : ManagePerpanjanganKerjaKerukHandler<ManagePerpanjanganKerjaKerukInternalRequirement> { }
    #endregion perpanjangan
}
