namespace Model.Layanan.PembongkaranInstalasiPerairan;

public enum PembongkaranInstalasiPerairanDocumentType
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
    PemohonAsPenanggungJawab = 90,
    BersediaBongkar = 100,
    LamaPemanfaatan = 110,

    // untuk izin
    BuktiKerjasama = 120,
    SuratTidakKeberatan = 130,

    // hasil survey
    PosisiGeografis = 140,
    Bathimetry = 150,
    Hidrografy = 160,
    KondisiLapisanDasar = 170,
    KoordinatPendaratan = 180,
    KoordinatInstalasi = 190,

    // dokumen teknis
    PerhitunganTeknis = 200,
    GambarDesainBangunan = 201,
    SOPPembongkaran = 202,
    LokasiPenyimpananHasilPembongkaran = 203,
    LamaPelaksanaan = 210,
    MetodeKerja = 220,
    RekomendasiKeselamatan = 230,
    RekomendasiDistrik = 240,
    StudiLingkungan = 250,
    SuratTidakKeberatanPersilanganPipa = 260,

    // dokumen hasil kajian
    TidakMemenuhiSyaratPenempatan = 270,
    TidakMemenuhiSyaratPemendaman = 280,

    // data pendukung
    RekomendasiPemda = 290,
    BAPeninjauanLapangan = 300,
    BARapatKoordinasi = 301,
    BARiskAssessment = 302,

    IzinUsahaPokok = 401, // Surat Izin Usaha Pokok (NIB Bersertifikat)

    //output izin
    SuratIjin = 900,

    Lainnya = 999,
}
