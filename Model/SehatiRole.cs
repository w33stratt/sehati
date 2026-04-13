using MicrovacWebCore;

namespace Model
{
    // # roles
    public class SehatiRole : IConstant
    {
        public const string Administrator = "Administrator";
        public const string AdministratorPortal = "AdministratorPortal";
        public const string Company = "Company";

        public const string PortAuthorityHead = "PortAuthorityHead";
        public const string NavigationDistrictHead = "NavigationDistrictHead";
        public const string KabagHukumHubla = "KabagHukumHubla";
        public const string SesditHubla = "SesditHubla";
        public const string DirjenHubla = "DirjenHubla";

        // TERSUS
        public const string TersusPembangunanEvaluator = "TersusPembangunanEvaluator";
        public const string TersusPengembanganEvaluator = "TersusPengembanganEvaluator";
        public const string TersusPengoperasianEvaluator = "TersusPengoperasianEvaluator";
        public const string TersusPerpanjanganPengoperasianEvaluator = "TersusPerpanjanganPengoperasianEvaluator";
        public const string TersusPerpanjanganPembangunanEvaluator = "TersusPerpanjanganPembangunanEvaluator";
        public const string TersusPerpanjanganPengembanganEvaluator = "TersusPerpanjanganPengembanganEvaluator";
        public const string TersusPenyesuaianEvaluator = "TersusPenyesuaianEvaluator";
        public const string TersusKasi = "TersusKasi";
        public const string TersusKasubdit = "TersusKasubdit";
        public const string TersusDirektur = "TersusDirektur";

        // TUKS
        public const string TuksPembangunanEvaluator = "TuksPembangunanEvaluator";
        public const string TuksPengembanganEvaluator = "TuksPengembanganEvaluator";
        public const string TuksPengoperasianEvaluator = "TuksPengoperasianEvaluator";
        public const string TuksPerpanjanganEvaluator = "TuksPerpanjanganPengoperasianEvaluator";
        public const string TuksPerpanjanganPengoperasianEvaluator = "TuksPerpanjanganPengoperasianEvaluator";
        public const string TuksPerpanjanganPembangunanEvaluator = "TuksPerpanjanganPembangunanEvaluator";
        public const string TuksPerpanjanganPengembanganEvaluator = "TuksPerpanjanganPengembanganEvaluator";
        public const string TuksPenyesuaianEvaluator = "TuksPenyesuaianEvaluator";
        public const string TuksKasi = "TuksKasi";
        public const string TuksKasubdit = "TuksKasubdit";
        public const string TuksDirektur = "TuksDirektur";

        // KERJA KERUK
        public const string KerjaKerukEvaluator = "KerjaKerukEvaluator";
        public const string KerjaKerukCoordinator = "KerjaKerukCoordinator";
        public const string KerjaKerukKasubdit = "KerjaKerukKasubdit";
        public const string KerjaKerukDirektur = "KerjaKerukDirektur";

        // PERPANJANGAN KERJA KERUK
        public const string PerpanjanganKerjaKerukEvaluator = "PerpanjanganKerjaKerukEvaluator";
        public const string PerpanjanganKerjaKerukCoordinator = "PerpanjanganKerjaKerukCoordinator";
        public const string PerpanjanganKerjaKerukKasubdit = "PerpanjanganKerjaKerukKasubdit";
        public const string PerpanjanganKerjaKerukDirektur = "PerpanjanganKerjaKerukDirektur";

        // KERJA REKLAMASI
        public const string KerjaReklamasiEvaluator = "KerjaReklamasiEvaluator";
        public const string KerjaReklamasiCoordinator = "KerjaReklamasiCoordinator";
        public const string KerjaReklamasiKasubdit = "KerjaReklamasiKasubdit";
        public const string KerjaReklamasiDirektur = "KerjaReklamasiDirektur";

        // PERPANJANGAN KERJA REKLAMASI
        public const string PerpanjanganKerjaReklamasiEvaluator = "PerpanjanganKerjaReklamasiEvaluator";
        public const string PerpanjanganKerjaReklamasiCoordinator = "PerpanjanganKerjaReklamasiCoordinator";
        public const string PerpanjanganKerjaReklamasiKasubdit = "PerpanjanganKerjaReklamasiKasubdit";
        public const string PerpanjanganKerjaReklamasiDirektur = "PerpanjanganKerjaReklamasiDirektur";

        // KERJA KERUK REKLAMASI (KKPL)
        public const string KerjaKerukReklamasiEvaluator = "KerjaKerukReklamasiEvaluator";
        public const string KerjaKerukReklamasiCoordinator = "KerjaKerukReklamasiCoordinator";
        public const string KerjaKerukReklamasiKasubdit = "KerjaKerukReklamasiKasubdit";
        public const string KerjaKerukReklamasiDirektur = "KerjaKerukReklamasiDirektur";

        // PERPANJANGAN KERJA KERUK DAN REKLAMASI
        public const string PerpanjanganKerjaKerukReklamasiEvaluator = "PerpanjanganKerjaKerukReklamasiEvaluator";
        public const string PerpanjanganKerjaKerukReklamasiCoordinator = "PerpanjanganKerjaKerukReklamasiCoordinator";
        public const string PerpanjanganKerjaKerukReklamasiKasubdit = "PerpanjanganKerjaKerukReklamasiKasubdit";
        public const string PerpanjanganKerjaKerukReklamasiDirektur = "PerpanjanganKerjaKerukReklamasiDirektur";

        // SALVAGE
        public const string SalvageEvaluator = "SalvageEvaluator";
        public const string SalvageCoordinator = "SalvageCoordinator";
        public const string SalvageKasubdit = "SalvageKasubdit";
        public const string SalvageDirektur = "SalvageDirektur";

        // PEMBANGUNAN INSTALASI PERAIRAN
        public const string PembangunanInstalasiPerairanEvaluator = "PembangunanInstalasiPerairanEvaluator";
        public const string PembangunanInstalasiPerairanCoordinator = "PembangunanInstalasiPerairanCoordinator";
        public const string PembangunanInstalasiPerairanKasubdit = "PembangunanInstalasiPerairanKasubdit";
        public const string PembangunanInstalasiPerairanDirektur = "PembangunanInstalasiPerairanDirektur";

        // PEMBONGKARAN INSTALASI PERAIRAN
        public const string PembongkaranInstalasiPerairanEvaluator = "PembongkaranInstalasiPerairanEvaluator";
        public const string PembongkaranInstalasiPerairanCoordinator = "PembongkaranInstalasiPerairanCoordinator";
        public const string PembongkaranInstalasiPerairanKasubdit = "PembongkaranInstalasiPerairanKasubdit";
        public const string PembongkaranInstalasiPerairanDirektur = "PembongkaranInstalasiPerairanDirektur";

        // SUTT
        public const string SuttEvaluator = "SuttEvaluator";
        public const string SuttCoordinator = "SuttCoordinator";
        public const string SuttKasubdit = "SuttKasubdit";
        public const string SuttDirektur = "SuttDirektur";

        // PERPANJANGAN JANGKA WAKTU PEMANFAATAN INSTALASI PERAIRAN
        public const string PemanfaatanInstalasiPerairanEvaluator = "PemanfaatanInstalasiPerairanEvaluator";
        public const string PemanfaatanInstalasiPerairanCoordinator = "PemanfaatanInstalasiPerairanCoordinator";
        public const string PemanfaatanInstalasiPerairanKasubdit = "PemanfaatanInstalasiPerairanKasubdit";
        public const string PemanfaatanInstalasiPerairanDirektur = "PemanfaatanInstalasiPerairanDirektur";

        // SIUKAK
        public const string SiukakPtsa = "SiukakPtsa";
        public const string SiukakEvaluator = "SiukakEvaluator";
        public const string SiukakKasi = "SiukakKasi";
        public const string SiukakKasubdit = "SiukakKasubdit";
        public const string SiukakDirektur = "SiukakDirektur";

        // PEMANFAATAN GARIS PANTAI
        public const string PemanfaatanGarisPantaiEvaluator = "PemanfaatanGarisPantaiEvaluator";
        public const string PemanfaatanGarisPantaiCoordinator = "PemanfaatanGarisPantaiCoordinator";
        public const string PemanfaatanGarisPantaiKasubdit = "PemanfaatanGarisPantaiKasubdit";
        public const string PemanfaatanGarisPantaiDirektur = "PemanfaatanGarisPantaiDirektur";

        // RSO
        public const string RsoEvaluator = "RsoEvaluator";
        public const string RsoCoordinator = "RsoCoordinator";
        public const string RsoKasubdit = "RsoKasubdit";
        public const string RsoDirektur = "RsoDirektur";

        // EBLANKO
        public const string EblankoOperator = "EblankoOperator";
        public const string EblankoTreasurer = "EblankoTreasurer";
    }
}
