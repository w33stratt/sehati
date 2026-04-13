namespace Model.Layanan.Salvage
{
    public enum SalvageDocumentType
    {
        Invoice = 10,
        Receipt = 20,

        // dokumen persyaratan
        SuratPermohonan = 30,
        ScanNPWP = 40,
        CopyKontrakKerja = 50,
        CopySuratIzin = 60,
        FCSertifikat = 70,
        SuratKuasa = 80,

        // kapal kerja
        PPKA = 90,
        RPK = 100,

        // rencana kerja
        JadwalKerja = 110,
        MetodeKerja = 120,
        TenagaKerja = 130,
        PeralatanKerja = 140,
        PetaWilayah = 150,
        CopyAktaKapal = 160,
        DeletionCertificate = 170,

        IzinUsahaPokok = 401, // Surat Izin Usaha Pokok (NIB Bersertifikat)

        //output izin
        SuratIjin = 900,

        Lainnya = 999,
    }
}
