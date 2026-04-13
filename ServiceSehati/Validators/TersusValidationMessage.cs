namespace ServiceSehati.Validators
{
    public class TersusValidationMessage
    {
        public const string EmptyWestBorder = "Batas barat tidak boleh kosong.";
        public const string EmptyEastBorder = "Batas timur tidak boleh kosong.";
        public const string EmptyNorthBorder = "Batas utara tidak boleh kosong.";
        public const string EmptySouthBorder = "Batas selatan tidak boleh kosong";

        public const string EmptyBusinessType = "Jenis usaha tidak boleh kosong";

        public const string EmptyAddress = "Alamat tersus tidak boleh kosong.";
        public const string EmptyRegion = "Lokasi tersus tidak boleh kosong.";
        public const string EmptyProjectAddress = "Alamat kegiatan tidak boleh kosong.";
        public const string EmptyProjectRegion = "Lokasi kegiatan tidak boleh kosong.";
        public const string EmptyDistanceFromProject = "Jarak dari izin usaha tidak boleh kosong.";

        public const string EmptyPoolSize = "Luas kolam tidak boleh kosong.";
        public const string EmptyPoolDepth = "Kedalaman kolam tidak boleh kosong.";
        public const string EmptyChannelLength = "Panjang alur tidak boleh kosong.";
        public const string EmptyChannelWidth = "Lebar alur tidak boleh kosong.";
        public const string EmptyChannelDepth = "Kedalaman alur tidak boleh kosong.";
        public const string EmptyDistanceToPort = "Jarak ke pelabuhan umum tidak boleh kosong.";

        public const string EmptyNearestSimilarCommodityTersusCompany = "Nama perusahaan terminal khusus komoditas sejenis terdekat tidak boleh kosong.";
        public const string EmptyNearestSimilarCommodityTersusDistance = "Jarak dari terminal khusus komoditas sejenis terdekat tidak boleh kosong.";
        public const string EmptyNearestPublicInterestTersusCompany = "Nama perusahaan terminal khusus untuk kepentingan umum terdekat tidak boleh kosong.";
        public const string EmptyNearestPublicInterestTersusDistance = "Jarak dari terminal khusus untuk kepentingan umum terdekat tidak boleh kosong.";

        public const string FilledNearestSimilarCommodityTersusCompany = "Nama perusahaan terminal khusus komoditas sejenis terdekat harus kosong.";
        public const string FilledNearestSimilarCommodityTersusDistance = "Jarak dari terminal khusus komoditas sejenis terdekat harus kosong.";
        public const string FilledNearestPublicInterestTersusCompany = "Nama perusahaan terminal khusus untuk kepentingan umum terdekat harus kosong.";
        public const string FilledNearestPublicInterestTersusDistance = "Jarak dari terminal khusus untuk kepentingan umum terdekat harus kosong.";

        public const string EmptySbnpFacilities = "Fasilitas SBNP tidak boleh kosong.";
        public const string FilledSbnpFacilities = "Fasilitas SBNP harus kosong.";

        public const string EmptyDocks = "Dermaga tidak boleh kosong.";
        public const string EmptyLandWorkAreas = "Daerah lingkungan kerja daratan tidak boleh kosong.";
        public const string EmptyWaterWorkAreas = "Daerah lingungan kerja perairan tidak boleh kosong.";
        public const string EmptyPortInterestAreas = "Daerah lingkungan kepentingan pelabuhan tidak boleh kosong.";
        public const string EmptyBreakWaterCoordinates = "Koordinat break water tidak boleh kosong.";

        public const string EmptyKbli = "KBLI tidak boleh kosong.";
        public const string EmptyPort = "Pelabuhan tidak boleh kosong.";
        public const string EmptyPortAuthority = "Penyelenggara pelabuhan tidak boleh kosong.";
        public const string EmptyNavigationDistrict = "Distrik navigasi tidak boleh kosong.";
        public const string EmptyCompany = "Perusahaan tidak boleh kosong.";
        public const string EmptyDocument = "Dokumen tidak boleh kosong.";
    }
}
