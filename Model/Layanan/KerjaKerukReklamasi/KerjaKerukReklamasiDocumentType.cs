namespace Model.Layanan.KerjaKerukReklamasi
{
    public enum KerjaKerukReklamasiDocumentType
    {
        Invoice = 10,
        Receipt = 20,

        // Dokumen Teknis
        PetaKedalaman = 100,
        ProfilPotongan = 101,
        AlinyemenAlurPelayaran = 102,
        KemiringanAlurPelayaran = 103,
        PenyelidikanTanah = 104,
        LokasiReklamasi = 105,
        DokumenLingkungan = 106,

        // Dokumen Persyaratan
        KontrakKerja = 107,
        PernyataanHakPengelolaan = 108,
        Pernyataan5Persen = 109,
        PernyataanPenggunaanLahan = 110,
        PertimbanganAspekKeselamatan = 111,
        PertimbanganPelabuhanSetempat = 112,
        PertimbanganWalikota = 113,
        PetaPengerukanReklamasi = 114,
        ProposalKerukReklamasi = 116, // proposal rencana kegiatan kerja keruk dan reklamasi

        // 
        JadwalProyek = 117, // Jadwal pelaksanaan Pekerjaan Pengerukan dan Reklamasi.
        AspekEkonomi = 118,
        DampakSosial = 119,
        BeritaAcaraPeninjauanLapangan = 120, // Berita Acara Peninjauan Lapangan oleh Tim Teknis
        DokumenBeritaAcaraSertifikatStandar = 121,
        PersetujuanKerjaKerukReklamasiSebelumnya = 122, // Persetujuan Pekerjaan Pengerukan dan Reklamasi Sebelumnya
        ProgresTerakhirKerjaKerukReklamasi = 123, // Laporan progress terakhir Pekerjaan Pengerukan dan Reklamasi yang diketahui oleh Penyelenggara Pelabuhan setempat
        AlasanKeterlambatan = 124, // Alasan/justifikasi keterlambatan dalam pelaksanaan Pekerjaan Pengerukan dan Reklamasi yang diketahui oleh Penyelenggara Pelabuhan setempat.
        LegalitasPemilikKegiatan = 125, // Dokumen Legalitas Status Pemilik Kegiatan
        MaksudTujuanRencanaProyek = 126,
        SuratPermohonan = 127, // Surat Permohonan

        // dokumen hasil audit
        DokumenBeritaAcaraHasilAudit = 400,

        IzinUsahaPokok = 401, // Surat Izin Usaha Pokok (NIB Bersertifikat)

        SuratIjin = 900,
        Lainnya = 999,
    }
}
