namespace Model.Layanan.Sutt;

public enum SuttDocumentType
{
    Invoice = 10,
    Receipt = 20,

    // dokumen persyaratan
    SuratPermohonan = 30,
    CopyNPWP = 40,
    CopyAktaPendirian = 50,
    CopyKeteranganDomisili = 60,
    BAPeninjauan = 70,
    SuratPenunjukan = 80,

    // surat pernyataan
    PenanggungJawabAsset = 90,
    BersediaBongkar = 100,
    LamaPemanfaatan = 110,

    // hasil survey
    PosisiGeografis = 120,
    Bathimetry = 130,
    Hidrografy = 140,

    // dokumen teknis
    PerhitunganTeknis = 150,
    LamaPelaksanaan = 160,
    MetodeKerja = 170,
    RekomendasiKeselamatanKsop = 180,
    RekomendasiKeselamatanPenerbangan = 190,
    RekomendasiDistrikNavigasi = 200,
    RekomendasiRuangBebas = 210,
    StudiLingkungan = 220,

    // data pendukung
    BaKoordinasi = 230,
    KajianResiko = 240,

    IzinUsahaPokok = 401, // Surat Izin Usaha Pokok (NIB Bersertifikat)

    //output izin
    SuratIjin = 900,

    Lainnya = 999,
}
