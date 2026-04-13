namespace Model.Layanan.KerjaKeruk
{
    public enum KerjaKerukDocumentType
    {
        Invoice = 10,
        Receipt = 20,

        // surat permohonan
        SuratPermohonan = 100,

        // persyaratan teknis
        PetaKedalaman = 200,
        ProfilPotongan = 201,
        AlinyemenAlurPelayaran = 202,
        KemiringanAlurPelayaran = 203,
        HasilPenyelidikanTanah = 204,
        HasilPengamatanArus = 205,

        // dokumen persyaratan
        KontrakKerja = 300, // Kontrak kerja sama antara pemilik kegiatan dengan pelaksana kegiatan
        DokumenLingkungan = 301, // Dokumen lingkungan yang telah disahkan oleh pejabat yang berwenang sesuai dengan ketentuan peraturan perundang-undangan di bidang lingkungan hidup
        PersetujuanUsahaPertambangan = 302,
        PertimbanganAspekKeselamatan = 303, // Pertimbangan terhadap aspek keselamatan dan keamanan pelayaran dari Syahbandar bersama-sama dengan Distrik Navigasi setempat
        PetaLautKerjaKeruk = 304,
        ProposalRencanaKerjaKeruk = 305,
        BeritaAcaraPeninjauan = 306,
        DokumenLegalitasStatusPemilik = 307,
        DokumenPendukungLainnya = 308, // Dokumen Pendukung Lainnya
        PersetujuanKerjaKerukSebelumnya = 309, // Persetujuan Pekerjaan Pengerukan Sebelumnya
        ProgresKerjaKeruk = 310, // Laporan progress terakhir Pekerjaan Pengerukan yang diketahui oleh Penyelenggara Pelabuhan setempat.
        AlasanKeterlambatan = 311, // Alasan/justifikasi keterlambatan dalam pelaksanaan Pekerjaan Pengerukan yang diketahui oleh Penyelenggara Pelabuhan setempat
        JadwalPelaksanaanKerjaKeruk = 312, // Jadwal pelaksanaan Pekerjaan Pengerukan

        // dokumen hasil audit
        DokumenBeritaAcara = 400,

        IzinUsahaPokok = 401, // Surat Izin Usaha Pokok (NIB Bersertifikat)

        SuratIjin = 900,
        Lainnya = 999,
    }
}
