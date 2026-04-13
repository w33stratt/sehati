using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Layanan.KerjaKerukReklamasi;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ServiceSehati.Security
{
    // KERJA KERUK REKLAMASI (KKPL) SECURITY
    public class ManageKerjaKerukReklamasiRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageKerjaKerukReklamasiInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageKerjaKerukReklamasiHandler<T> : AuthorizationHandler<T, KerjaKerukReklamasi> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, KerjaKerukReklamasi resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);

            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KerjaKerukReklamasiDirektur);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KerjaKerukReklamasiKasubdit);
            var isCoordinator = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KerjaKerukReklamasiCoordinator);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isCoordinator || isSesdit || isKabagHukum || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageKerjaKerukReklamasiHandler : ManageKerjaKerukReklamasiHandler<ManageKerjaKerukReklamasiRequirement> { }
    public class ManageKerjaKerukReklamasiInternalHandler : ManageKerjaKerukReklamasiHandler<ManageKerjaKerukReklamasiInternalRequirement > { }


    // PERPANJANGAN KERJA KERUK DAN REKLAMASI SECURITY
    #region perpanjangan

    public class ManagePerpanjanganKerjaKerukReklamasiRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePerpanjanganKerjaKerukReklamasiInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePerpanjanganKerjaKerukReklamasiHandler<T> : AuthorizationHandler<T, KerjaKerukReklamasi> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, KerjaKerukReklamasi resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);

            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PerpanjanganKerjaKerukReklamasiDirektur);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PerpanjanganKerjaKerukReklamasiKasubdit);
            var isCoordinator = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PerpanjanganKerjaKerukReklamasiCoordinator);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isCoordinator || isSesdit || isKabagHukum || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePerpanjanganKerjaKerukReklamasiHandler : ManagePerpanjanganKerjaKerukReklamasiHandler<ManagePerpanjanganKerjaKerukReklamasiRequirement> { }
    public class ManagePerpanjanganKerjaKerukReklamasiInternalHandler : ManagePerpanjanganKerjaKerukReklamasiHandler<ManagePerpanjanganKerjaKerukReklamasiInternalRequirement> { }
    #endregion perpanjangan
}
