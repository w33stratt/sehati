using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Model;

namespace ServiceSehati.Security
{
    public class ManageEsignDocumentRequirement : IAuthorizationRequirement;
    public class ManageEsignDocumentHandler : AuthorizationHandler<ManageEsignDocumentRequirement, EsignDocument>
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, ManageEsignDocumentRequirement requirement, EsignDocument resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var nik = context.User.Claims.FirstOrDefault(e => e.Type == "nik")?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isCompany = !string.IsNullOrWhiteSpace(nib);
            var isSameNik = resource.Sender.Nik == nik;

            if (isAdmin || (!isCompany && isSameNik))
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class SignEsignDocumentRequirement : IAuthorizationRequirement;
    public class SignEsignDocumentHandler : AuthorizationHandler<SignEsignDocumentRequirement, EsignDocument>
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, SignEsignDocumentRequirement requirement, EsignDocument resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var nik = context.User.Claims.FirstOrDefault(e => e.Type == "nik")?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isCompany = !string.IsNullOrWhiteSpace(nib);
            var isSameNik = resource.Receiver.Nik == nik;

            if (isAdmin || (!isCompany && isSameNik))
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }
}
