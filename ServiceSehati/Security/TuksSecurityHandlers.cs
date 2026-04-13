using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using Model;
using Newtonsoft.Json;
using Newtonsoft.Json.Serialization;
using ServiceSehati.Data;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;
using Model.Layanan.TUKS.Pengoperasian;
using Model.Layanan.TUKS.Pembangunan;
using Model.Layanan.TUKS.Pengembangan;
using Model.Layanan.TUKS.PerpanjanganPembangunan;
using Model.Layanan.TUKS.PerpanjanganPengembangan;
using Model.Layanan.TUKS.PerpanjanganPengoperasian;
using Model.Layanan.TUKS.Penyesuaian;
using Model.Layanan.TUKS.Base;

namespace ServiceSehati.Security
{
    // BERITA ACARA PEMBANGUNAN Tuks SECURITY
    public class ManageBeritaAcaraPembangunanTuksRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageBeritaAcaraPembangunanTuksInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageBeritaAcaraPembangunanTuksHandler<T> : AuthorizationHandler<T, BeritaAcaraPembangunanTuks> where T: IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, BeritaAcaraPembangunanTuks resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var isNavigationDistrictHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.NavigationDistrictHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
                isSameSatuanKerja = resource.Tuks.PortAuthority.Code == satuanKerjaCode;
            if (isNavigationDistrictHead)
                isSameSatuanKerja = resource.Tuks.NavigationDistrict.Code == satuanKerjaCode;

            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageBeritaAcaraPembangunanTuksHandler : ManageBeritaAcaraPembangunanTuksHandler<ManageBeritaAcaraPembangunanTuksRequirement> { }
    public class ManageBeritaAcaraPembangunanTuksInternalHandler : ManageBeritaAcaraPembangunanTuksHandler<ManageBeritaAcaraPembangunanTuksInternalRequirement> { }

    // PEMBANGUNAN Tuks SECURITY
    public class ManagePembangunanTuksRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePembangunanTuksInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePembangunanTuksHandler<T> : AuthorizationHandler<T, PembangunanTuks> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PembangunanTuks resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);
            var isKasi = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksKasi);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksKasubdit);
            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksDirektur);            

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isSesdit || isKabagHukum || isKasi || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePembangunanTuksHandler : ManagePembangunanTuksHandler<ManagePembangunanTuksRequirement> { }
    public class ManagePembangunanTuksInternalHandler : ManagePembangunanTuksHandler<ManagePembangunanTuksInternalRequirement> { }

    // BERITA ACARA PENGOPERASIAN Tuks SECURITY
    public class ManageBeritaAcaraPengoperasianTuksRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageBeritaAcaraPengoperasianTuksInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageBeritaAcaraPengoperasianTuksHandler<T> : AuthorizationHandler<T, BeritaAcaraPengoperasianTuks> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, BeritaAcaraPengoperasianTuks resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var isNavigationDistrictHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.NavigationDistrictHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
                isSameSatuanKerja = resource.Tuks.PortAuthority.Code == satuanKerjaCode;
            if (isNavigationDistrictHead)
                isSameSatuanKerja = resource.Tuks.NavigationDistrict.Code == satuanKerjaCode;

            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageBeritaAcaraPengoperasianTuksHandler : ManageBeritaAcaraPengoperasianTuksHandler<ManageBeritaAcaraPengoperasianTuksRequirement> { }
    public class ManageBeritaAcaraPengoperasianTuksInternalHandler : ManageBeritaAcaraPengoperasianTuksHandler<ManageBeritaAcaraPengoperasianTuksInternalRequirement> { }

    // PENGEMBANGAN Tuks SECURITY
    public class ManagePengoperasianTuksRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePengoperasianTuksInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePengoperasianTuksHandler<T> : AuthorizationHandler<T, PengoperasianTuks> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PengoperasianTuks resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);
            var isKasi = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksKasi);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksKasubdit);
            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksDirektur);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isSesdit || isKabagHukum || isKasi || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePengoperasianTuksHandler : ManagePengoperasianTuksHandler<ManagePengoperasianTuksRequirement> { }
    public class ManagePengoperasianTuksInternalHandler : ManagePengoperasianTuksHandler<ManagePengoperasianTuksInternalRequirement> { }

    // BERITA ACARA PENGEMBANGAN Tuks SECURITY
    public class ManageBeritaAcaraPengembanganTuksRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageBeritaAcaraPengembanganTuksInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageBeritaAcaraPengembanganTuksHandler<T> : AuthorizationHandler<T, BeritaAcaraPengembanganTuks> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, BeritaAcaraPengembanganTuks resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var isNavigationDistrictHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.NavigationDistrictHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
                isSameSatuanKerja = resource.Tuks.PortAuthority.Code == satuanKerjaCode;
            if (isNavigationDistrictHead)
                isSameSatuanKerja = resource.Tuks.NavigationDistrict.Code == satuanKerjaCode;

            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageBeritaAcaraPengembanganTuksHandler : ManageBeritaAcaraPengembanganTuksHandler<ManageBeritaAcaraPengembanganTuksRequirement> { }
    public class ManageBeritaAcaraPengembanganTuksInternalHandler : ManageBeritaAcaraPengembanganTuksHandler<ManageBeritaAcaraPengembanganTuksInternalRequirement> { }

    // PENGEMBANGAN Tuks SECURITY
    public class ManagePengembanganTuksRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePengembanganTuksInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePengembanganTuksHandler<T> : AuthorizationHandler<T, PengembanganTuks> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PengembanganTuks resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);
            var isKasi = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksKasi);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksKasubdit);
            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksDirektur);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isSesdit || isKabagHukum || isKasi || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePengembanganTuksHandler : ManagePengembanganTuksHandler<ManagePengembanganTuksRequirement> { }
    public class ManagePengembanganTuksInternalHandler : ManagePengembanganTuksHandler<ManagePengembanganTuksInternalRequirement> { }

    // BERITA ACARA PERPANJANGAN Tuks SECURITY
    public class ManageBeritaAcaraPerpanjanganPengoperasianTuksRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageBeritaAcaraPerpanjanganPengoperasianTuksInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageBeritaAcaraPerpanjanganPengoperasianTuksHandler<T> : AuthorizationHandler<T, BeritaAcaraPerpanjanganPengoperasianTuks> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, BeritaAcaraPerpanjanganPengoperasianTuks resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var isNavigationDistrictHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.NavigationDistrictHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
                isSameSatuanKerja = resource.Tuks.PortAuthority.Code == satuanKerjaCode;
            if (isNavigationDistrictHead)
                isSameSatuanKerja = resource.Tuks.NavigationDistrict.Code == satuanKerjaCode;

            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageBeritaAcaraPerpanjanganPengoperasianTuksHandler : ManageBeritaAcaraPerpanjanganPengoperasianTuksHandler<ManageBeritaAcaraPerpanjanganPengoperasianTuksRequirement> { }
    public class ManageBeritaAcaraPerpanjanganPengoperasianTuksInternalHandler : ManageBeritaAcaraPerpanjanganPengoperasianTuksHandler<ManageBeritaAcaraPerpanjanganPengoperasianTuksInternalRequirement> { }

    // PERPANJANGAN Tuks SECURITY
    public class ManagePerpanjanganPengoperasianTuksRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePerpanjanganPengoperasianTuksInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePerpanjanganPengoperasianTuksHandler<T> : AuthorizationHandler<T, PerpanjanganPengoperasianTuks> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PerpanjanganPengoperasianTuks resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);
            var isKasi = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksKasi);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksKasubdit);
            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksDirektur);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isSesdit || isKabagHukum || isKasi || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePerpanjanganPengoperasianTuksHandler : ManagePerpanjanganPengoperasianTuksHandler<ManagePerpanjanganPengoperasianTuksRequirement> { }
    public class ManagePerpanjanganPengoperasianTuksInternalHandler : ManagePerpanjanganPengoperasianTuksHandler<ManagePerpanjanganPengoperasianTuksInternalRequirement> { }

    // BERITA ACARA PERPANJANGAN PEMBANGUNAN Tuks SECURITY
    public class ManageBeritaAcaraPerpanjanganPembangunanTuksRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageBeritaAcaraPerpanjanganPembangunanTuksInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageBeritaAcaraPerpanjanganPembangunanTuksHandler<T> : AuthorizationHandler<T, BeritaAcaraPerpanjanganPembangunanTuks> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, BeritaAcaraPerpanjanganPembangunanTuks resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var isNavigationDistrictHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.NavigationDistrictHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
                isSameSatuanKerja = resource.Tuks.PortAuthority.Code == satuanKerjaCode;
            if (isNavigationDistrictHead)
                isSameSatuanKerja = resource.Tuks.NavigationDistrict.Code == satuanKerjaCode;

            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageBeritaAcaraPerpanjanganPembangunanTuksHandler : ManageBeritaAcaraPerpanjanganPembangunanTuksHandler<ManageBeritaAcaraPerpanjanganPembangunanTuksRequirement> { }
    public class ManageBeritaAcaraPerpanjanganPembangunanTuksInternalHandler : ManageBeritaAcaraPerpanjanganPembangunanTuksHandler<ManageBeritaAcaraPerpanjanganPembangunanTuksInternalRequirement> { }

    // PERPANJANGAN PEMBANGUNAN Tuks SECURITY
    public class ManagePerpanjanganPembangunanTuksRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePerpanjanganPembangunanTuksInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePerpanjanganPembangunanTuksHandler<T> : AuthorizationHandler<T, PerpanjanganPembangunanTuks> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PerpanjanganPembangunanTuks resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);
            var isKasi = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksKasi);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksKasubdit);
            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksDirektur);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isSesdit || isKabagHukum || isKasi || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePerpanjanganPembangunanTuksHandler : ManagePerpanjanganPembangunanTuksHandler<ManagePerpanjanganPembangunanTuksRequirement> { }
    public class ManagePerpanjanganPembangunanTuksInternalHandler : ManagePerpanjanganPembangunanTuksHandler<ManagePerpanjanganPembangunanTuksInternalRequirement> { }

    // BERITA ACARA PERPANJANGAN PENGEMBANGAN Tuks SECURITY
    public class ManageBeritaAcaraPerpanjanganPengembanganTuksRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageBeritaAcaraPerpanjanganPengembanganTuksInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageBeritaAcaraPerpanjanganPengembanganTuksHandler<T> : AuthorizationHandler<T, BeritaAcaraPerpanjanganPengembanganTuks> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, BeritaAcaraPerpanjanganPengembanganTuks resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var isNavigationDistrictHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.NavigationDistrictHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
                isSameSatuanKerja = resource.Tuks.PortAuthority.Code == satuanKerjaCode;
            if (isNavigationDistrictHead)
                isSameSatuanKerja = resource.Tuks.NavigationDistrict.Code == satuanKerjaCode;

            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageBeritaAcaraPerpanjanganPengembanganTuksHandler : ManageBeritaAcaraPerpanjanganPengembanganTuksHandler<ManageBeritaAcaraPerpanjanganPengembanganTuksRequirement> { }
    public class ManageBeritaAcaraPerpanjanganPengembanganTuksInternalHandler : ManageBeritaAcaraPerpanjanganPengembanganTuksHandler<ManageBeritaAcaraPerpanjanganPengembanganTuksInternalRequirement> { }

    // PERPANJANGAN PENGEMBANGAN Tuks SECURITY
    public class ManagePerpanjanganPengembanganTuksRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePerpanjanganPengembanganTuksInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePerpanjanganPengembanganTuksHandler<T> : AuthorizationHandler<T, PerpanjanganPengembanganTuks> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PerpanjanganPengembanganTuks resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);
            var isKasi = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksKasi);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksKasubdit);
            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksDirektur);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isSesdit || isKabagHukum || isKasi || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePerpanjanganPengembanganTuksHandler : ManagePerpanjanganPengembanganTuksHandler<ManagePerpanjanganPengembanganTuksRequirement> { }
    public class ManagePerpanjanganPengembanganTuksInternalHandler : ManagePerpanjanganPengembanganTuksHandler<ManagePerpanjanganPengembanganTuksInternalRequirement> { }

    // BERITA ACARA PENYESUAIAN Tuks SECURITY
    public class ManageBeritaAcaraPenyesuaianTuksRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageBeritaAcaraPenyesuaianTuksInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageBeritaAcaraPenyesuaianTuksHandler<T> : AuthorizationHandler<T, BeritaAcaraPenyesuaianTuks> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, BeritaAcaraPenyesuaianTuks resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var isNavigationDistrictHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.NavigationDistrictHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
                isSameSatuanKerja = resource.Tuks.PortAuthority.Code == satuanKerjaCode;
            if (isNavigationDistrictHead)
                isSameSatuanKerja = resource.Tuks.NavigationDistrict.Code == satuanKerjaCode;

            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageBeritaAcaraPenyesuaianTuksHandler : ManageBeritaAcaraPenyesuaianTuksHandler<ManageBeritaAcaraPenyesuaianTuksRequirement> { }
    public class ManageBeritaAcaraPenyesuaianTuksInternalHandler : ManageBeritaAcaraPenyesuaianTuksHandler<ManageBeritaAcaraPenyesuaianTuksInternalRequirement> { }

    // PENYESUAIAN Tuks SECURITY
    public class ManagePenyesuaianTuksRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePenyesuaianTuksInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePenyesuaianTuksHandler<T> : AuthorizationHandler<T, PenyesuaianTuks> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PenyesuaianTuks resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);
            var isKasi = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksKasi);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksKasubdit);
            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksDirektur);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isSesdit || isKabagHukum || isKasi || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePenyesuaianTuksHandler : ManagePenyesuaianTuksHandler<ManagePenyesuaianTuksRequirement> { }
    public class ManagePenyesuaianTuksInternalHandler : ManagePenyesuaianTuksHandler<ManagePenyesuaianTuksInternalRequirement> { }


    // Tuks TEMPORARY
    public class ManageTuksTemporaryRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageTuksTemporaryInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageTuksTemporaryHandler<T> : AuthorizationHandler<T, TuksTemporary> where T : IAuthorizationRequirement, IIncludeCompany
    {
        private readonly SehatiDbContext dbContext;

        public ManageTuksTemporaryHandler(SehatiDbContext dbContext)
        {
            this.dbContext = dbContext;
        }

        protected override async Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, TuksTemporary resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var settings = new JsonSerializerSettings { ReferenceLoopHandling = ReferenceLoopHandling.Ignore, ContractResolver = new CamelCasePropertyNamesContractResolver() };
            var tuks = JsonConvert.DeserializeObject<Tuks>(resource.Data, settings);            

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
            {
                var portAuthority = await dbContext.Set<SatuanKerja>().FirstOrDefaultAsync(e => e.Id == tuks.FkPortAuthorityId);
                isSameSatuanKerja = portAuthority?.Code == satuanKerjaCode;
            }

            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkCompanyId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);
        }    
    }

    public class ManageTuksTemporaryHandler : ManageTuksTemporaryHandler<ManageTuksTemporaryRequirement>
    {
        public ManageTuksTemporaryHandler(SehatiDbContext dbContext) : base(dbContext) { }
    }

    public class ManageTuksTemporaryInternalHandler : ManageTuksTemporaryHandler<ManageTuksTemporaryInternalRequirement>
    {
        public ManageTuksTemporaryInternalHandler(SehatiDbContext dbContext) : base(dbContext) { }
    }
}
