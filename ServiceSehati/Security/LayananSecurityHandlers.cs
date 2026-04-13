using Microsoft.AspNetCore.Authorization;
using Model;
using Model.Interfaces;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ServiceSehati.Security
{
    public class ReadLayananChecklistRequirement : IAuthorizationRequirement { }
    public class ReadLayananChecklistHandler : AuthorizationHandler<ReadLayananChecklistRequirement, LayananChecklist>
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, ReadLayananChecklistRequirement requirement, LayananChecklist resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isCompany = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Company);
            // TODO: think will allow all roles to read LayananChecklist since its being used for read only checlist form ??
            if (isAdmin || isCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageUnavailableUserRequirement : IAuthorizationRequirement { }
    public class ManageUnavailableUserHandler : AuthorizationHandler<ManageUnavailableUserRequirement, SehatiUser>
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, ManageUnavailableUserRequirement requirement, SehatiUser resource)
        {
            List<string> coordinatorRoles = [
                SehatiRole.TersusKasi,
                SehatiRole.TuksKasi,
                SehatiRole.RsoCoordinator,
                SehatiRole.PemanfaatanGarisPantaiCoordinator,
                SehatiRole.SiukakKasi,
                SehatiRole.KerjaKerukCoordinator,
                SehatiRole.PerpanjanganKerjaKerukCoordinator,
                SehatiRole.KerjaReklamasiCoordinator,
                SehatiRole.PerpanjanganKerjaReklamasiCoordinator,
                SehatiRole.KerjaKerukReklamasiCoordinator,
                SehatiRole.PerpanjanganKerjaKerukReklamasiCoordinator,
                SehatiRole.PembangunanInstalasiPerairanCoordinator,
                SehatiRole.PemanfaatanInstalasiPerairanCoordinator,
                SehatiRole.PembongkaranInstalasiPerairanCoordinator,
                SehatiRole.SalvageCoordinator,
                SehatiRole.SuttCoordinator
            ];

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isCoordinator = context.User.HasClaim(e => e.Type == ClaimTypes.Role && coordinatorRoles.Contains(e.Value));
            var isSameSatuanKerja = context.User.HasClaim(e => e.Type == "satuan_kerja_code" && e.Value == resource.Employee?.SatuanKerja?.Code);

            if (isAdmin || ((isCoordinator) && isSameSatuanKerja))
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageModelHasCompanyRequirement : IAuthorizationRequirement { }
    public class ManageModelHasCompanyHandler : AuthorizationHandler<ManageModelHasCompanyRequirement, IHasCompany>
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, ManageModelHasCompanyRequirement requirement, IHasCompany resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isEblankoOperator = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.EblankoOperator);
            var isEblankoTreasurer = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.EblankoTreasurer);
            var IsRsoEvaluator = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.RsoEvaluator);
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = resource.FkOwnerId == nib;

            if (isAdmin || isSameCompany || isEblankoOperator || isEblankoTreasurer || IsRsoEvaluator)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }
}
