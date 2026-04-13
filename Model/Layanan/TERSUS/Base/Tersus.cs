using Model.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using Model.Layanan.TERSUS.Pengoperasian;
using Model.Layanan.TERSUS.Pembangunan;
using Model.Layanan.TERSUS.Pengembangan;
using Model.Layanan.TERSUS.PerpanjanganPembangunan;
using Model.Layanan.TERSUS.PerpanjanganPengembangan;
using Model.Layanan.TERSUS.PerpanjanganPengoperasian;
using Model.Layanan.TERSUS.Penyesuaian;
using Model.Interfaces;

namespace Model.Layanan.TERSUS.Base
{
    public class Tersus : BaseEntity<long>, IHasCompany
    {
        public string Key { get; set; }
        public TersusStatus Status { get; set; }
        public DateTime? InvalidatedDate { get; set; }

        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public DateTime? PermitExpiredDate { get; set; }
        public LayananType LayananType { get; set; }

        public decimal PoolSize { get; set; } // m2
        public decimal PoolDepth { get; set; } // m LW
        public decimal ChannelLength { get; set; } // km
        public decimal ChannelWidth { get; set; } // m
        public decimal ChannelDepth { get; set; } // mLWS
        public string BreakWaterSize { get; set; } // m2
        public string BreakWaterConstruction { get; set; }
        public List<string> OtherTechnicalData { get; set; }

        public decimal DistanceToPort { get; set; }
        public string WestBorder { get; set; }
        public string EastBorder { get; set; }
        public string NorthBorder { get; set; }
        public string SouthBorder { get; set; }

        public string NearestSimilarCommodityTersusCompany { get; set; }
        public decimal? NearestSimilarCommodityTersusDistance { get; set; }
        public string NearestPublicInterestTersusCompany { get; set; }
        public decimal? NearestPublicInterestTersusDistance { get; set; }

        public List<string> Facilities { get; set; } = [];
        public List<string> SbnpFacilities { get; set; } = [];

        public string Address { get; set; } // Lokasi Tersus
        public string ProjectAddress { get; set; } // Lokasi Kegiatan
        public decimal DistanceFromProject { get; set; } // km														 		

        [ForeignKey(nameof(FkRegionId))]
        public Region Region { get; set; }
        public string FkRegionId { get; set; }

        [ForeignKey(nameof(FkProjectRegionId))]
        public Region ProjectRegion { get; set; }
        public string FkProjectRegionId { get; set; }

        [ForeignKey(nameof(FkPortId))]
        public Port Port { get; set; }
        public string FkPortId { get; set; }

        [ForeignKey(nameof(FkTerminalId))]
        public Terminal Terminal { get; set; }
        public string FkTerminalId { get; set; }

        [ForeignKey(nameof(FkPortAuthorityId))]
        public SatuanKerja PortAuthority { get; set; }
        public string FkPortAuthorityId { get; set; }

        [ForeignKey(nameof(FkNavigationDistrictId))]
        public SatuanKerja NavigationDistrict { get; set; }
        public string FkNavigationDistrictId { get; set; }

        [ForeignKey(nameof(FkCompanyId))]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }

        // For data access
        [ForeignKey(nameof(FkOwnerId))]
        public Company Owner { get; set; }
        public string FkOwnerId { get; set; }

        public List<TersusKbli> TersusKblis { get; set; } = [];
        public List<TersusDock> TersusDocks { get; set; } = [];
        public List<TersusLandWorkArea> LandWorkAreas { get; set; } = [];
        public List<TersusWaterWorkArea> WaterWorkAreas { get; set; } = [];
        public List<TersusPortInterestArea> PortInterestAreas { get; set; } = [];
        public List<TersusBreakWaterCoordinate> BreakWaterCoordinates { get; set; } = [];
        public List<TersusDocument> Documents { get; set; } = [];

        // LAYANAN
        public BeritaAcaraPembangunanTersus BeritaAcaraPembangunan { get; set; }

        [InverseProperty("Tersus")]
        public BeritaAcaraPengembanganTersus BeritaAcaraPengembangan { get; set; }

        [InverseProperty("Tersus")]
        public BeritaAcaraPengoperasianTersus BeritaAcaraPengoperasian { get; set; }

        [InverseProperty("Tersus")]
        public BeritaAcaraPerpanjanganPengoperasianTersus BeritaAcaraPerpanjanganPengoperasian { get; set; }

        [InverseProperty("Tersus")]
        public BeritaAcaraPerpanjanganPembangunanTersus BeritaAcaraPerpanjanganPembangunan { get; set; }

        [InverseProperty("Tersus")]
        public BeritaAcaraPerpanjanganPengembanganTersus BeritaAcaraPerpanjanganPengembangan { get; set; }

        [InverseProperty("Tersus")]
        public BeritaAcaraPenyesuaianTersus BeritaAcaraPenyesuaian { get; set; }

        [InverseProperty("Tersus")]
        public PembangunanTersus Pembangunan { get; set; }

        [InverseProperty("Tersus")]
        public PengembanganTersus Pengembangan { get; set; }

        [InverseProperty("Tersus")]
        public PengoperasianTersus Pengoperasian { get; set; }

        [InverseProperty("Tersus")]
        public PerpanjanganPengoperasianTersus PerpanjanganPengoperasian { get; set; }

        [InverseProperty("Tersus")]
        public PerpanjanganPembangunanTersus PerpanjanganPembangunan { get; set; }

        [InverseProperty("Tersus")]
        public PerpanjanganPengembanganTersus PerpanjanganPengembangan { get; set; }

        [InverseProperty("Tersus")]
        public PenyesuaianTersus Penyesuaian { get; set; }
    }
}
