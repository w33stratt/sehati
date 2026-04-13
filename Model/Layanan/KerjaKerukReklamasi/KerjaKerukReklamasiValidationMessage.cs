namespace ServiceSehati.Validators
{
    public static class KerjaKerukReklamasiValidationMessage
    {
        public const string EmptyActivityIssuer = "Nama Perusahaan tidak boleh kosong";
        public const string EmptyActivityDocNumber = "SK Izin Usaha tidak boleh kosong";
        public const string EmptyActivityDocDate = "Tanggal SK tidak boleh kosong";
        public const string EmptyActivities = "Pekerjaan Pengerukan dan Reklamasi tidak boleh kosong.";
        public const string EmptyWaterReclamationArea = "Luas Reklamasi Perairan (Ha) tidak boleh kosong.";
        public const string EmptyBusinessType = "Bidang Usaha tidak boleh kosong.";
        public const string EmptyKbliId = "Kode KBLI tidak boleh kosong.";
        public const string EmptyKerukEquipments = "Peralatan Kerja Keruk tidak boleh kosong.";
        public const string EmptyKerukRegions = "Informasi Lokasi Keruk tidak boleh kosong.";
        public const string EmptyLocations = "Titik Koordinat Lokasi tidak boleh kosong.";
        public const string EmptyNauticalChartNumber = "Nomor Peta Laut tidak boleh kosong.";
        public const string EmptyPermitType = "Jenis Izin tidak boleh kosong.";
        public const string EmptyReklamasiEquipments = "Peralatan Kerja Reklamasi tidak boleh kosong.";
        public const string EmptyReklamasiRegions = "Informasi Lokasi Reklamasi tidak boleh kosong.";
        public const string EmptyTotalVolume = "Jumlah Material Reklamasi (m3) tidak boleh kosong.";

        public const string EmptyPersonInCharge = "Penanggung Jawab tidak boleh kosong.";
        public const string EmptyConsideration = "Konsideran tidak boleh kosong.";
        public const string EmptyJustificationReasons = "Alasan Justifikasi tidak boleh kosong.";
    }
}
