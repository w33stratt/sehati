namespace Model.Oss
{
	public static class OssLicenseStatus
	{
		public const string Submit = "09"; //Dokumen permohonan dan persyaratan izin sudah diisi dan dilengkapi
		public const string DokumenLengkap = "10"; // Dokumen permohonan izin sudah lengkap dan benar
		public const string DokumenBelumLengkap = "11"; // Dokumen permohonan izin belum lengkap
		public const string Validasi = "20"; // Petugas melakukan pengecekkan terhadap permohonan izin tersebut
		public const string VerifikasiPembayaran = "30"; // Petugas melakukan verifikasi pembayaran terhadap Pelaku Usaha
		public const string KonfirmasiPembayaran = "31"; // Petugas melakukan konfirmasi pembayaran terhadap Pelaku Usaha
		public const string InvoiceTerbit = "32"; // Pelaku usaha telah melakukan pembayaran PNBP
		public const string Inspeksi = "40"; // Petugas melakukan pengecekan ke lapangan
		public const string KonfirmasiPersyaratan = "41"; // Pemberhentian perhitungan SLA perizinan karena ada urgensi tertentu
		public const string DataKonfirmasiPersyaratan = "42"; // Mulai kembali perhitungan SLA perizinan
		public const string RekonfirmasiPersyaratan = "43"; // Pemberhentian perhitungan SLA kembali ke awal
		public const string DataRekonfirmasiPersyaratan = "44"; // Mulai kembali perhitungan SLA perizinan dari awal
		public const string PengambilanNomor = "49"; // Pengambilan nomor oss
		public const string Disetujui = "50"; // Petugas menyetujui Izin dari Pelaku Usaha
		public const string Peringatan = "60"; // Petugas memberikan peringatan terhadap Izin Pelaku Usaha; apabila Izin tersebut bermasalah
		public const string PenghentianSementaraKegiatanBerusaha = "70"; // Petugas menghentikan sementara kegiatan berusaha; apabila Izin tersebut bermasalah
		public const string PengenaanDendaAdministratif = "80"; // Petugas memberikan denda administratif; apabila Izin tersebut bermasalah
		public const string Ditolak = "90"; // Petugas menolak permohonan Izin Usaha
		public const string PencabutanPerizinanBerusaha = "91"; // Petugas mencabut Izin Usaha
		public const string PembatalanPerizinanBerusaha = "92"; // Petugas membatalkan Izin Berusaha
	}
}
