namespace Model.Layanan.PemanfaatanGarisPantai
{
    public enum PemanfaatanGarisPantaiDocumentType
    {
        // TPK & NON TPK
        SuratPermohonanPenyelenggaraPelabuhan = 10,
        DataAdministrasiBadanUsaha = 20,
        AktaPendirianPerusahaan = 30,
        IzinUsahaPokok = 40,
        GambarTataLetakFasilitas = 50,
        DokumenLingkunganHidup = 60,
        RekomendasiKeselamatanPelayaran = 70,

        // TPK ONLY
        PenetapanTPK = 80,

        // NON TPK ONLY
        DokumenProyekMemanfaatkanGarisPantai = 90,
        IzinPersetujuanBangunanGedung = 100,

        // others
        SuratIjin = 900,
        Lainnya = 999,
    }
}
