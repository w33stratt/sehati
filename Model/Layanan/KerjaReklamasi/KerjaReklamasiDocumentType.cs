namespace Model.Layanan.KerjaReklamasi
{
    public enum KerjaReklamasiDocumentType
    {
        Invoice = 10,
        Receipt = 20,

        // Dokumen Teknis
        PetaKedalaman = 100, // Peta Pengukuran Kedalaman Awal (Predredge sounding) lokasi Reklamasi
        ProfilPotongan = 101,
        AlinyemenAlurPelayaran = 102,
        KemiringanAlurPelayaran = 103,
        PenyelidikanTanah = 104,
        LokasiReklamasi = 105,
        DokumenLingkungan = 106, // Dokumen Lingkungan

        // Dokumen Persyaratan
        KontrakKerja = 108, // Kontrak kerja sama antara pemilik kegiatan dengan pelaksana kegiatan
        PernyataanHakPengelolaan = 109, // Surat pernyataan bahwa lahan hasil kegiatan Kerja Reklamasi akan dimohonkan hak pengelolaannya oleh Penyelenggara Pelabuhan setempat sesuai dengan ketentuan perundang-undangan
        Pernyataan5Persen = 110, // Surat kesediaan untuk menyerahkan seluas 5% dari total lahan hasil kegiatan kerja Reklamasi
        PernyataanPenggunaanLahan = 111,
        PertimbanganAspekKeselamatan = 112, // Pertimbangan terhadap aspek keselamatan dan keamanan pelayaran dari Syahbandar bersama-sama dengan Distrik Navigasi setempat
        PertimbanganPelabuhanSetempat = 113, // Pertimbangan dari Penyelenggara Pelabuhan setempat
        PertimbanganWalikota = 114, // Pertimbangan dari bupati/walikota setempat
        PetaPengerukanReklamasi = 115, // Peta Pengukuran Kedalaman Awal (Predredge sounding) lokasi Reklamasi
        ProposalReklamasi = 116, // Proposal rencana kegiatan kerja Reklamasi
        PernyataanHasilReklamasi = 117, // Surat pernyataan bahwa areal lahan hasil kegiatan kerja Reklamasi digunakan untuk menunjang usaha pokok
        SalinanIzinTERSUS = 118,
        PetaLokasiReklamasi = 119, // Peta laut yang menggambarkan lokasi kegiatan kerja Reklamasi

        //
        SuratPermohonan = 120, // Surat Permohonan
        MaksudTujuanRencanaProyek = 121,
        JadwalProyek = 122, // Jadwal Pelaksanaan Pekerjaan Reklamasi
        AspekEkonomi = 123,
        DampakSosial = 124,
        LegalitasPemilikKegiatan = 125, // Dokumen Legalitas Status Pemilik Kegiatan

        // Dokumen Persyaratan
        PersetujuanPekerjaanReklamasiSebelumnya = 126, // Persetujuan Pekerjaan Reklamasi Sebelumnya
        LaporanProgressTerakhir = 127, // Laporan progress terakhir Pekerjaan Reklamasi yang diketahui oleh Penyelenggara Pelabuhan setempat
        JustifikasiKeterlambatan = 128, // Alasan/justifikasi keterlambatan dalam pelaksanaan Pekerjaan Reklamasi yang diketahui oleh Penyelenggara Pelabuhan setempat
        BeritaAcaraPeninjauanLapanganTimTeknis = 129, // Berita Acara Peninjauan Lapangan Unit Pelaksana Teknis

        // dokumen hasil audit
        DokumenBeritaAcara = 400,

        IzinUsahaPokok = 401, // Surat Izin Usaha Pokok (NIB Bersertifikat)

        SuratIjin = 900,
        Lainnya = 999,
    }
}
