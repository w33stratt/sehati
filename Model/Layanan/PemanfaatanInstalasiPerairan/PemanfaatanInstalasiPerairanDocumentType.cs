namespace Model.Layanan.PemanfaatanInstalasiPerairan;

public enum PemanfaatanInstalasiPerairanDocumentType
{
    Invoice = 10,
    Receipt = 20,

    // dokumen persyaratan
    SuratPermohonan = 30,
    CopySuratIzinMembangunPipaKabel = 40,
    SuratPenunjukan = 50,

    // dokumen teknis
    UjiKelayakanPipaKabel = 60,
    SuratRiskAssessment = 70,

    // data pendukung
    KabelEsdm = 80,
    KabelKominfo= 90,
    BaKoordinasiPembokaran = 100,

    IzinUsahaPokok = 401, // Surat Izin Usaha Pokok (NIB Bersertifikat)

    //output izin
    SuratIjin = 900,

    Lainnya = 999,
}
