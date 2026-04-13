namespace ServiceSehati.Validators
{
    public static class KerjaReklamasiValidationMessage
    {
        public const string EmptyActivityIssuer = "Nama Perusahaan tidak boleh kosong";
        public const string EmptyActivityDocNumber = "SK Izin Usaha tidak boleh kosong";
        public const string EmptyActivityDocDate = "Tanggal SK tidak boleh kosong";
        public const string EmptyBusinessType = "Bidang Usaha tidak boleh kosong";
        public const string EmptyEquipments = "Peralatan Reklamasi yang Digunakan tidak boleh kosong";
        public const string EmptyKbliId = "Kode KBLI tidak boleh kosong";
        public const string EmptyLocations = "Titik Koordinat Lokasi tidak boleh kosong";
        public const string EmptyNauticalChartNumber = "Nomor Peta Laut tidak boleh kosong";
        public const string EmptyPermitType = "Jenis Izin tidak boleh kosong";
        public const string EmptyPortType = "Status Kepelabuhanan tidak boleh kosong";
        public const string EmptyReclamationArea = "Luas Reklamasi (Ha) tidak boleh kosong";
        public const string EmptyReclamationMaterialArea = "Jumlah Material Reklamasi (m3) tidak boleh kosong";
        public const string EmptyRemainingWaterReclamationArea = "Sisa Luas Reklamasi (Ha) tidak boleh kosong";
        public const string EmptyRemainingReclamationMaterialVolume = "Sisa Jumlah Material Reklamasi (m3) tidak boleh kosong";

        public const string EmptyPersonInCharge = "Penanggung Jawab tidak boleh kosong.";
        public const string EmptyConsideration = "Konsideran tidak boleh kosong.";
        public const string EmptyJustificationReasons = "Alasan Justifikasi tidak boleh kosong.";
    }
}
