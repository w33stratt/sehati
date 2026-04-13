namespace Model.Layanan.RSO
{
    public enum RsoDocumentType
    {
        SuratPermohonan = 10,
        BeritaAcaraHasilPresentasiCompanyProfile = 20,
        AktaNotaris = 30,
        NIB = 40,
        NPWP = 50,
        SuratPernyataanTenagaAhli = 60,
        SertifikatTenagaAhli = 70,
        KtpTenagaAhli = 90,
        JaminanSosialTenagaAhli = 100,
        UndanganDokumenPresentasiCompanyProfile = 110,

        // only show in "Penetapan"
        SKTerakhirPenetapanRSO = 80,

        Invoice = 220,
        Receipt = 230,

        // others
        SuratIjin = 900,
        Lainnya = 999,
    }
}
