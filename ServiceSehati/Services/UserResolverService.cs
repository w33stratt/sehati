using Microsoft.AspNetCore.Http;
using Model;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;

namespace ServiceSehati.Services
{
    public class UserResolverService
    {
        public readonly IHttpContextAccessor context;

        public UserResolverService(IHttpContextAccessor context)
        {
            this.context = context;
        }

        public string GetNameIdentifier()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return null;

            return context.HttpContext.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        }

        public List<string> GetRoles()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return [];

            return context.HttpContext.User.Claims.Where(e => e.Type == ClaimTypes.Role).Select(e => e.Value).ToList();
        }

        public string GetFullName()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return null;

            return context.HttpContext.User.FindFirst("full_name")?.Value;
        }

        public string GetNik()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return null;

            return context.HttpContext.User.FindFirst("nik")?.Value;
        }

        public string GetNip()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return null;

            return context.HttpContext.User.FindFirst("nip")?.Value;
        }

        public string GetNib()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return null;

            return context.HttpContext.User.FindFirst("nib")?.Value;
        }

        public string GetSatuanKerjaId()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return null;

            return context.HttpContext.User.FindFirst("satuan_kerja_id")?.Value;
        }

        public string GetSatuanKerjaCode()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return null;

            return context.HttpContext.User.FindFirst("satuan_kerja_code")?.Value;
        }

        public string GetUserName()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return null;

            return context.HttpContext.User.FindFirst("username")?.Value;
        }

        public bool IsAdministrator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
        }

        public bool IsPortAuthorityHead()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PortAuthorityHead);
        }

        public bool IsNavigationDistrictHead()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.NavigationDistrictHead);
        }

        public bool IsCompany()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Company);
        }

        #region TERSUS
        public bool IsTersusEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            List<string> evaluatorRoles = [
                SehatiRole.TersusPembangunanEvaluator,
                SehatiRole.TersusPengembanganEvaluator,
                SehatiRole.TersusPengoperasianEvaluator,
                SehatiRole.TersusPenyesuaianEvaluator,
                SehatiRole.TersusPerpanjanganPengoperasianEvaluator,
                SehatiRole.TersusPerpanjanganPembangunanEvaluator,
                SehatiRole.TersusPerpanjanganPengembanganEvaluator,
            ];

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && evaluatorRoles.Contains(e.Value));
        }

        public bool IsTersusPembangunanEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusPembangunanEvaluator);
        }

        public bool IsTersusPengoperasianEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusPengoperasianEvaluator);
        }

        public bool IsTersusPengembanganEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusPengembanganEvaluator);
        }

        public bool IsTersusPerpanjanganPengoperasianEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusPerpanjanganPengoperasianEvaluator);
        }

        public bool IsTersusPerpanjanganPembangunanEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusPerpanjanganPembangunanEvaluator);
        }

        public bool IsTersusPerpanjanganPengembanganEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusPerpanjanganPengembanganEvaluator);
        }

        public bool IsTersusPenyesuaianEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TersusPenyesuaianEvaluator);
        }
        #endregion

        #region TUKS
        public bool IsTuksEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            List<string> evaluatorRoles = [
                SehatiRole.TuksPembangunanEvaluator,
                SehatiRole.TuksPengembanganEvaluator,
                SehatiRole.TuksPengoperasianEvaluator,
                SehatiRole.TuksPenyesuaianEvaluator,
                SehatiRole.TuksPerpanjanganPengoperasianEvaluator,
                SehatiRole.TuksPerpanjanganPembangunanEvaluator,
                SehatiRole.TuksPerpanjanganPengembanganEvaluator,
            ];
            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && evaluatorRoles.Contains(e.Value));
        }

        public bool IsTuksPembangunanEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksPembangunanEvaluator);
        }

        public bool IsTuksPengoperasianEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksPengoperasianEvaluator);
        }

        public bool IsTuksPengembanganEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksPengembanganEvaluator);
        }

        public bool IsTuksPerpanjanganPengoperasianEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksPerpanjanganPengoperasianEvaluator);
        }

        public bool IsTuksPerpanjanganPembangunanEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksPerpanjanganPembangunanEvaluator);
        }

        public bool IsTuksPerpanjanganPengembanganEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksPerpanjanganPengembanganEvaluator);
        }

        public bool IsTuksPenyesuaianEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.TuksPenyesuaianEvaluator);
        }
        #endregion

        public bool IsSiukakEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SiukakEvaluator);
        }

        public bool IsRsoEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.RsoEvaluator);
        }

        public bool IsPemanfaatanGarisPantaiEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PemanfaatanGarisPantaiEvaluator);
        }

        #region Pba
        public bool IsSuttEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SuttEvaluator);
        }
        public bool IsPembongkaranInstalasiPerairanEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PembongkaranInstalasiPerairanEvaluator);
        }

        public bool IsPembangunanInstalasiPerairanEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PembangunanInstalasiPerairanEvaluator);
        }

        public bool IsPemanfaatanInstalasiPerairanEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PemanfaatanInstalasiPerairanEvaluator);
        }
        public bool IsSalvageEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.SalvageEvaluator);
        }

        #endregion

        #region kepelabuhan

        public bool IsPerpanjanganKerjaReklamasiEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PerpanjanganKerjaReklamasiEvaluator);
        }

        public bool IsPerpanjanganKerjaKerukEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PerpanjanganKerjaKerukEvaluator);
        }

        public bool IsPerpanjanganKerjaKerukReklamasiEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.PerpanjanganKerjaKerukReklamasiEvaluator);
        }

        public bool IsKerjaKerukEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KerjaKerukEvaluator);
        }

        public bool IsKerjaKerukReklamasiEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KerjaKerukReklamasiEvaluator);
        }

        public bool IsKerjaReklamasiEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.KerjaReklamasiEvaluator);
        }

        #endregion


        // THIS IS FOR ALL EVALUATOR IN ALL LAYANAN
        public bool IsEvaluator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            // TODO: ADD ALL EVALUATOR ROLES HERE
            List<string> evaluatorRoles = [
                SehatiRole.TersusPembangunanEvaluator,
                SehatiRole.TersusPengembanganEvaluator,
                SehatiRole.TersusPengoperasianEvaluator,
                SehatiRole.TersusPenyesuaianEvaluator,
                SehatiRole.TersusPerpanjanganPengoperasianEvaluator,
                SehatiRole.TersusPerpanjanganPembangunanEvaluator,
                SehatiRole.TersusPerpanjanganPengembanganEvaluator,

                SehatiRole.TuksPembangunanEvaluator,
                SehatiRole.TuksPengembanganEvaluator,
                SehatiRole.TuksPengoperasianEvaluator,
                SehatiRole.TuksPenyesuaianEvaluator,
                SehatiRole.TuksPerpanjanganPengoperasianEvaluator,
                SehatiRole.TuksPerpanjanganPembangunanEvaluator,
                SehatiRole.TuksPerpanjanganPengembanganEvaluator,

                SehatiRole.SuttEvaluator,
                SehatiRole.PembongkaranInstalasiPerairanEvaluator,
                SehatiRole.PembangunanInstalasiPerairanEvaluator,
                SehatiRole.PemanfaatanInstalasiPerairanEvaluator,
                SehatiRole.SalvageEvaluator,
                SehatiRole.PerpanjanganKerjaReklamasiEvaluator,
                SehatiRole.PerpanjanganKerjaKerukEvaluator,
                SehatiRole.PerpanjanganKerjaKerukReklamasiEvaluator,
                SehatiRole.KerjaKerukEvaluator,
                SehatiRole.KerjaKerukReklamasiEvaluator,
                SehatiRole.KerjaReklamasiEvaluator,

                SehatiRole.RsoEvaluator,
                SehatiRole.SiukakEvaluator,
                SehatiRole.PemanfaatanGarisPantaiEvaluator
            ];

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && evaluatorRoles.Contains(e.Value));
        }

        // THIS IS FOR ALL COORDINATOR IN ALL LAYANAN
        public bool IsCoordinator()
        {
            if (context.HttpContext == null || context.HttpContext.User == null)
                return false;

            // TODO: ADD ALL COORDINATOR ROLES HERE
            List<string> evaluatorRoles = [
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

            return context.HttpContext.User.HasClaim(e => e.Type == ClaimTypes.Role && evaluatorRoles.Contains(e.Value));
        }
    }
}
