using Model.Common;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using Model.Layanan.TUKS.Pengoperasian;
using Model.Layanan.TUKS.Pembangunan;
using Model.Layanan.TUKS.Pengembangan;
using Model.Layanan.TUKS.PerpanjanganPembangunan;
using Model.Layanan.TUKS.PerpanjanganPengembangan;
using Model.Layanan.TUKS.PerpanjanganPengoperasian;
using Model.Layanan.TUKS.Penyesuaian;
using Model.Layanan.TERSUS.Base;
using Model.Interfaces;

namespace Model.Layanan.TUKS.Base
{
    public class Tuks : BaseEntity<long>, IHasCompany
    {
        public string Key { get; set; }
        public TuksStatus Status { get; set; }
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

        public string NearestSimilarCommodityTuksCompany { get; set; }
        public decimal? NearestSimilarCommodityTuksDistance { get; set; }
        public string NearestPublicInterestTuksCompany { get; set; }
        public decimal? NearestPublicInterestTuksDistance { get; set; }

        public List<string> Facilities { get; set; } = [];
        public List<string> SbnpFacilities { get; set; } = [];

        public string Address { get; set; } // Lokasi Tuks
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

        public List<TuksKbli> TuksKblis { get; set; } = [];
        public List<TuksDock> TuksDocks { get; set; } = [];
        public List<TuksDocument> Documents { get; set; } = [];
        public List<TuksBreakWaterCoordinate> BreakWaterCoordinates { get; set; } = [];

        public BeritaAcaraPembangunanTuks BeritaAcaraPembangunan { get; set; }

        [InverseProperty("Tuks")]
        public BeritaAcaraPengembanganTuks BeritaAcaraPengembangan { get; set; }

        [InverseProperty("Tuks")]
        public BeritaAcaraPengoperasianTuks BeritaAcaraPengoperasian { get; set; }

        [InverseProperty("Tuks")]
        public BeritaAcaraPerpanjanganPengoperasianTuks BeritaAcaraPerpanjanganPengoperasian { get; set; }

        [InverseProperty("Tuks")]
        public BeritaAcaraPerpanjanganPembangunanTuks BeritaAcaraPerpanjanganPembangunan { get; set; }

        [InverseProperty("Tuks")]
        public BeritaAcaraPerpanjanganPengembanganTuks BeritaAcaraPerpanjanganPengembangan { get; set; }

        [InverseProperty("Tuks")]
        public BeritaAcaraPenyesuaianTuks BeritaAcaraPenyesuaian { get; set; }

        [InverseProperty("Tuks")]
        public PembangunanTuks Pembangunan { get; set; }

        [InverseProperty("Tuks")]
        public PengembanganTuks Pengembangan { get; set; }

        [InverseProperty("Tuks")]
        public PengoperasianTuks Pengoperasian { get; set; }

        [InverseProperty("Tuks")]
        public PerpanjanganPengoperasianTuks PerpanjanganPengoperasian { get; set; }

        [InverseProperty("Tuks")]
        public PerpanjanganPembangunanTuks PerpanjanganPembangunan { get; set; }

        [InverseProperty("Tuks")]
        public PerpanjanganPengembanganTuks PerpanjanganPengembangan { get; set; }

        [InverseProperty("Tuks")]
        public PenyesuaianTuks Penyesuaian { get; set; }
    }
}
