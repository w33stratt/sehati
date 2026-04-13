using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using Model;
using Newtonsoft.Json;
using Newtonsoft.Json.Serialization;
using ServiceSehati.Data;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;
using Model.Layanan.TERSUS.Pengoperasian;
using Model.Layanan.TERSUS.Pembangunan;
using Model.Layanan.TERSUS.Pengembangan;
using Model.Layanan.TERSUS.PerpanjanganPembangunan;
using Model.Layanan.TERSUS.PerpanjanganPengembangan;
using Model.Layanan.TERSUS.PerpanjanganPengoperasian;
using Model.Layanan.TERSUS.Penyesuaian;
using Model.Layanan.TERSUS.Base;

namespace ServiceSehati.Security
{
    // BERITA ACARA PEMBANGUNAN TERSUS SECURITY
    public class ManageBeritaAcaraPembangunanTersusRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageBeritaAcaraPembangunanTersusInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageBeritaAcaraPembangunanTersusHandler<T> : AuthorizationHandler<T, BeritaAcaraPembangunanTersus> where T: IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, BeritaAcaraPembangunanTersus resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var isNavigationDistrictHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.NavigationDistrictHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
                isSameSatuanKerja = resource.Tersus.PortAuthority.Code == satuanKerjaCode;
            if (isNavigationDistrictHead)
                isSameSatuanKerja = resource.Tersus.NavigationDistrict.Code == satuanKerjaCode;

            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageBeritaAcaraPembangunanTersusHandler : ManageBeritaAcaraPembangunanTersusHandler<ManageBeritaAcaraPembangunanTersusRequirement> { }
    public class ManageBeritaAcaraPembangunanTersusInternalHandler : ManageBeritaAcaraPembangunanTersusHandler<ManageBeritaAcaraPembangunanTersusInternalRequirement> { }

    // PEMBANGUNAN TERSUS SECURITY
    public class ManagePembangunanTersusRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePembangunanTersusInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePembangunanTersusHandler<T> : AuthorizationHandler<T, PembangunanTersus> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PembangunanTersus resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);
            var isKasi = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusKasi);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusKasubdit);
            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusDirektur);            

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isSesdit || isKabagHukum || isKasi || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePembangunanTersusHandler : ManagePembangunanTersusHandler<ManagePembangunanTersusRequirement> { }
    public class ManagePembangunanTersusInternalHandler : ManagePembangunanTersusHandler<ManagePembangunanTersusInternalRequirement> { }

    // BERITA ACARA PENGOPERASIAN TERSUS SECURITY
    public class ManageBeritaAcaraPengoperasianTersusRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageBeritaAcaraPengoperasianTersusInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageBeritaAcaraPengoperasianTersusHandler<T> : AuthorizationHandler<T, BeritaAcaraPengoperasianTersus> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, BeritaAcaraPengoperasianTersus resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var isNavigationDistrictHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.NavigationDistrictHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
                isSameSatuanKerja = resource.Tersus.PortAuthority.Code == satuanKerjaCode;
            if (isNavigationDistrictHead)
                isSameSatuanKerja = resource.Tersus.NavigationDistrict.Code == satuanKerjaCode;

            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageBeritaAcaraPengoperasianTersusHandler : ManageBeritaAcaraPengoperasianTersusHandler<ManageBeritaAcaraPengoperasianTersusRequirement> { }
    public class ManageBeritaAcaraPengoperasianTersusInternalHandler : ManageBeritaAcaraPengoperasianTersusHandler<ManageBeritaAcaraPengoperasianTersusInternalRequirement> { }

    // PENGEMBANGAN TERSUS SECURITY
    public class ManagePengoperasianTersusRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePengoperasianTersusInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePengoperasianTersusHandler<T> : AuthorizationHandler<T, PengoperasianTersus> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PengoperasianTersus resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);
            var isKasi = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusKasi);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusKasubdit);
            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusDirektur);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isSesdit || isKabagHukum || isKasi || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePengoperasianTersusHandler : ManagePengoperasianTersusHandler<ManagePengoperasianTersusRequirement> { }
    public class ManagePengoperasianTersusInternalHandler : ManagePengoperasianTersusHandler<ManagePengoperasianTersusInternalRequirement> { }

    // BERITA ACARA PENGEMBANGAN TERSUS SECURITY
    public class ManageBeritaAcaraPengembanganTersusRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageBeritaAcaraPengembanganTersusInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageBeritaAcaraPengembanganTersusHandler<T> : AuthorizationHandler<T, BeritaAcaraPengembanganTersus> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, BeritaAcaraPengembanganTersus resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var isNavigationDistrictHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.NavigationDistrictHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
                isSameSatuanKerja = resource.Tersus.PortAuthority.Code == satuanKerjaCode;
            if (isNavigationDistrictHead)
                isSameSatuanKerja = resource.Tersus.NavigationDistrict.Code == satuanKerjaCode;

            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageBeritaAcaraPengembanganTersusHandler : ManageBeritaAcaraPengembanganTersusHandler<ManageBeritaAcaraPengembanganTersusRequirement> { }
    public class ManageBeritaAcaraPengembanganTersusInternalHandler : ManageBeritaAcaraPengembanganTersusHandler<ManageBeritaAcaraPengembanganTersusInternalRequirement> { }

    // PENGEMBANGAN TERSUS SECURITY
    public class ManagePengembanganTersusRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePengembanganTersusInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePengembanganTersusHandler<T> : AuthorizationHandler<T, PengembanganTersus> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PengembanganTersus resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);
            var isKasi = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusKasi);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusKasubdit);
            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusDirektur);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isSesdit || isKabagHukum || isKasi || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePengembanganTersusHandler : ManagePengembanganTersusHandler<ManagePengembanganTersusRequirement> { }
    public class ManagePengembanganTersusInternalHandler : ManagePengembanganTersusHandler<ManagePengembanganTersusInternalRequirement> { }

    // BERITA ACARA PERPANJANGAN TERSUS SECURITY
    public class ManageBeritaAcaraPerpanjanganPengoperasianTersusRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageBeritaAcaraPerpanjanganPengoperasianTersusInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageBeritaAcaraPerpanjanganPengoperasianTersusHandler<T> : AuthorizationHandler<T, BeritaAcaraPerpanjanganPengoperasianTersus> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, BeritaAcaraPerpanjanganPengoperasianTersus resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var isNavigationDistrictHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.NavigationDistrictHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
                isSameSatuanKerja = resource.Tersus.PortAuthority.Code == satuanKerjaCode;
            if (isNavigationDistrictHead)
                isSameSatuanKerja = resource.Tersus.NavigationDistrict.Code == satuanKerjaCode;

            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageBeritaAcaraPerpanjanganPengoperasianTersusHandler : ManageBeritaAcaraPerpanjanganPengoperasianTersusHandler<ManageBeritaAcaraPerpanjanganPengoperasianTersusRequirement> { }
    public class ManageBeritaAcaraPerpanjanganPengoperasianTersusInternalHandler : ManageBeritaAcaraPerpanjanganPengoperasianTersusHandler<ManageBeritaAcaraPerpanjanganPengoperasianTersusInternalRequirement> { }

    // PERPANJANGAN TERSUS SECURITY
    public class ManagePerpanjanganPengoperasianTersusRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePerpanjanganPengoperasianTersusInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePerpanjanganPengoperasianTersusHandler<T> : AuthorizationHandler<T, PerpanjanganPengoperasianTersus> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PerpanjanganPengoperasianTersus resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);
            var isKasi = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusKasi);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusKasubdit);
            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusDirektur);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isSesdit || isKabagHukum || isKasi || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePerpanjanganPengoperasianTersusHandler : ManagePerpanjanganPengoperasianTersusHandler<ManagePerpanjanganPengoperasianTersusRequirement> { }
    public class ManagePerpanjanganPengoperasianTersusInternalHandler : ManagePerpanjanganPengoperasianTersusHandler<ManagePerpanjanganPengoperasianTersusInternalRequirement> { }

    // BERITA ACARA PERPANJANGAN PEMBANGUNAN TERSUS SECURITY
    public class ManageBeritaAcaraPerpanjanganPembangunanTersusRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageBeritaAcaraPerpanjanganPembangunanTersusInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageBeritaAcaraPerpanjanganPembangunanTersusHandler<T> : AuthorizationHandler<T, BeritaAcaraPerpanjanganPembangunanTersus> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, BeritaAcaraPerpanjanganPembangunanTersus resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var isNavigationDistrictHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.NavigationDistrictHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
                isSameSatuanKerja = resource.Tersus.PortAuthority.Code == satuanKerjaCode;
            if (isNavigationDistrictHead)
                isSameSatuanKerja = resource.Tersus.NavigationDistrict.Code == satuanKerjaCode;

            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageBeritaAcaraPerpanjanganPembangunanTersusHandler : ManageBeritaAcaraPerpanjanganPembangunanTersusHandler<ManageBeritaAcaraPerpanjanganPembangunanTersusRequirement> { }
    public class ManageBeritaAcaraPerpanjanganPembangunanTersusInternalHandler : ManageBeritaAcaraPerpanjanganPembangunanTersusHandler<ManageBeritaAcaraPerpanjanganPembangunanTersusInternalRequirement> { }

    // PERPANJANGAN PEMBANGUNAN TERSUS SECURITY
    public class ManagePerpanjanganPembangunanTersusRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePerpanjanganPembangunanTersusInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePerpanjanganPembangunanTersusHandler<T> : AuthorizationHandler<T, PerpanjanganPembangunanTersus> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PerpanjanganPembangunanTersus resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);
            var isKasi = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusKasi);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusKasubdit);
            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusDirektur);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isSesdit || isKabagHukum || isKasi || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePerpanjanganPembangunanTersusHandler : ManagePerpanjanganPembangunanTersusHandler<ManagePerpanjanganPembangunanTersusRequirement> { }
    public class ManagePerpanjanganPembangunanTersusInternalHandler : ManagePerpanjanganPembangunanTersusHandler<ManagePerpanjanganPembangunanTersusInternalRequirement> { }

    // BERITA ACARA PERPANJANGAN PENGEMBANGAN TERSUS SECURITY
    public class ManageBeritaAcaraPerpanjanganPengembanganTersusRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageBeritaAcaraPerpanjanganPengembanganTersusHandler<T> : AuthorizationHandler<T, BeritaAcaraPerpanjanganPengembanganTersus> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, BeritaAcaraPerpanjanganPengembanganTersus resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var isNavigationDistrictHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.NavigationDistrictHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
                isSameSatuanKerja = resource.Tersus.PortAuthority.Code == satuanKerjaCode;
            if (isNavigationDistrictHead)
                isSameSatuanKerja = resource.Tersus.NavigationDistrict.Code == satuanKerjaCode;

            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageBeritaAcaraPerpanjanganPengembanganTersusHandler : ManageBeritaAcaraPerpanjanganPengembanganTersusHandler<ManageBeritaAcaraPerpanjanganPengembanganTersusRequirement> { }
    public class ManageBeritaAcaraPerpanjanganPengembanganTersusInternalHandler : ManageBeritaAcaraPerpanjanganPengembanganTersusHandler<ManageBeritaAcaraPerpanjanganPengembanganTersusInternalRequirement> { }

    // PERPANJANGAN PENGEMBANGAN TERSUS SECURITY
    public class ManagePerpanjanganPengembanganTersusRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePerpanjanganPengembanganTersusInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePerpanjanganPengembanganTersusHandler<T> : AuthorizationHandler<T, PerpanjanganPengembanganTersus> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PerpanjanganPengembanganTersus resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);
            var isKasi = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusKasi);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusKasubdit);
            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusDirektur);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isSesdit || isKabagHukum || isKasi || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePerpanjanganPengembanganTersusHandler : ManagePerpanjanganPengembanganTersusHandler<ManagePerpanjanganPengembanganTersusRequirement> { }
    public class ManagePerpanjanganPengembanganTersusInternalHandler : ManagePerpanjanganPengembanganTersusHandler<ManagePerpanjanganPengembanganTersusInternalRequirement> { }

    // BERITA ACARA PENYESUAIAN TERSUS SECURITY
    public class ManageBeritaAcaraPenyesuaianTersusRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageBeritaAcaraPenyesuaianTersusInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageBeritaAcaraPenyesuaianTersusHandler<T> : AuthorizationHandler<T, BeritaAcaraPenyesuaianTersus> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, BeritaAcaraPenyesuaianTersus resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var isNavigationDistrictHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.NavigationDistrictHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
                isSameSatuanKerja = resource.Tersus.PortAuthority.Code == satuanKerjaCode;
            if (isNavigationDistrictHead)
                isSameSatuanKerja = resource.Tersus.NavigationDistrict.Code == satuanKerjaCode;

            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManageBeritaAcaraPenyesuaianTersusHandler : ManageBeritaAcaraPenyesuaianTersusHandler<ManageBeritaAcaraPenyesuaianTersusRequirement> { }
    public class ManageBeritaAcaraPenyesuaianTersusInternalHandler : ManageBeritaAcaraPenyesuaianTersusHandler<ManageBeritaAcaraPenyesuaianTersusInternalRequirement> { }

    // PENYESUAIAN TERSUS SECURITY
    public class ManagePenyesuaianTersusRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManagePenyesuaianTersusInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManagePenyesuaianTersusHandler<T> : AuthorizationHandler<T, PenyesuaianTersus> where T : IAuthorizationRequirement, IIncludeCompany
    {
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, PenyesuaianTersus resource)
        {
            var userId = context.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;

            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isDirjen = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.DirjenHubla);
            var isSesdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SesditHubla);
            var isKabagHukum = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KabagHukumHubla);
            var isKasi = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusKasi);
            var isKasubdit = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusKasubdit);
            var isDirektur = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusDirektur);

            var hasEvaluator = resource.Evaluators.Any(e => e.FkEvaluatorId == userId);
            var isSameCompany = requirement.IncludeCompany && resource.FkOwnerId == nib;

            if (isAdmin || isDirjen || isSesdit || isKabagHukum || isKasi || isKasubdit || isDirektur || hasEvaluator || isSameCompany)
                context.Succeed(requirement);

            return Task.CompletedTask;
        }
    }

    public class ManagePenyesuaianTersusHandler : ManagePenyesuaianTersusHandler<ManagePenyesuaianTersusRequirement> { }
    public class ManagePenyesuaianTersusInternalHandler : ManagePenyesuaianTersusHandler<ManagePenyesuaianTersusInternalRequirement> { }


    // TERSUS TEMPORARY
    public class ManageTersusTemporaryRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => true; } }
    public class ManageTersusTemporaryInternalRequirement : IAuthorizationRequirement, IIncludeCompany { public bool IncludeCompany { get => false; } }
    public class ManageTersusTemporaryHandler<T> : AuthorizationHandler<T, TersusTemporary> where T : IAuthorizationRequirement, IIncludeCompany
    {
        private readonly SehatiDbContext dbContext;

        public ManageTersusTemporaryHandler(SehatiDbContext dbContext)
        {
            this.dbContext = dbContext;
        }

        protected override async Task HandleRequirementAsync(AuthorizationHandlerContext context, T requirement, TersusTemporary resource)
        {
            var isAdmin = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var isPortAuthorityHead = context.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
            var satuanKerjaCode = context.User.Claims.FirstOrDefault(e => e.Type == "satuan_kerja_code")?.Value;

            var settings = new JsonSerializerSettings { ReferenceLoopHandling = ReferenceLoopHandling.Ignore, ContractResolver = new CamelCasePropertyNamesContractResolver() };
            var tersus = JsonConvert.DeserializeObject<Tersus>(resource.Data, settings);            

            var isSameSatuanKerja = false;
            if (isPortAuthorityHead)
            {
                var portAuthority = await dbContext.Set<SatuanKerja>().FirstOrDefaultAsync(e => e.Id == tersus.FkPortAuthorityId);
                isSameSatuanKerja = portAuthority?.Code == satuanKerjaCode;
            }
                
            var nib = context.User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = requirement.IncludeCompany && resource.FkCompanyId == nib;

            if (isAdmin || isSameSatuanKerja || isSameCompany)
                context.Succeed(requirement);
        }    
    }

    public class ManageTersusTemporaryHandler : ManageTersusTemporaryHandler<ManageTersusTemporaryRequirement>
    {
        public ManageTersusTemporaryHandler(SehatiDbContext dbContext) : base(dbContext) { }
    }

    public class ManageTersusTemporaryInternalHandler : ManageTersusTemporaryHandler<ManageTersusTemporaryInternalRequirement>
    {
        public ManageTersusTemporaryInternalHandler(SehatiDbContext dbContext) : base(dbContext) { }
    }
}
