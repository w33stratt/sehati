using MicrovacWebCore.Helpers;
using Model.Common;
using Model.Interfaces;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKerukReklamasi
{
    public class KerjaKerukReklamasi : BaseEntity<long>, ICamundaModel<KerjaKerukReklamasiStatus>,
        ILayananOss, IHasCompany, IHasPayment, IHasBillings<KerjaKerukReklamasi, KerjaKerukReklamasiBilling>
    {
        public string Key { get; set; }
        public LayananType LayananType { get; set; }
        public DateTime? InvalidatedDate { get; set; }

        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public DateTime? PermitExpiredDate { get; set; }
        public int? PermitExpiredMonths { get; set; }
        public int? PermitExpiredWeeks { get; set; }
        public int? PermitExpiredDays { get; set; }
        public DateTime? SubmissionDate { get; set; }
        public DateTime? AuditDate { get; set; }
        public string KbliId { get; set; }


        // For camunda purpose
        public long? ProcessInstanceKey { get; set; }
        public long? ProcessInstanceVersion { get; set; }
        public KerjaKerukReklamasiStatus? LastStatus { get; set; }


        // service-specific scalar data
        // # scalar
        #region #region service-specific scalar data

        public string ActivityIssuer { get; set; }
        public string ActivityDocNumber { get; set; }
        public DateTime? ActivityDocDate { get; set; }

        public string OtherTechnicalData { get; set; }
        public DredgingPortType PortType { get; set; }
        public DredgingPermitType PermitType { get; set; }
        public DumpingLocationType DumpingLocationType { get; set; }
        public DredgingLocationType DredgingLocationType { get; set; }
        public decimal InitialDesignDepth { get; set; }
        public decimal FinalDesignDepth { get; set; }
        public decimal TotalVolume { get; set; }
        public decimal WaterReclamationArea { get; set; }
        public string KerukProjectAddress { get; set; }
        public string ReklamasiProjectAddress { get; set; }
        public string NauticalChartNumber { get; set; }

        // Isian Evaluator
        public string PersonInCharge { get; set; }
        public string BusinessType { get; set; } // pelaku usaha
        public string Consideration { get; set; }

        public DateTime? PermitExtensionExpiredDate { get; set; } // Masa Kegiatan Perpanjangan Pekerjaan Reklamasi
        public decimal? RemainingDredgingVolume { get; set; } // Sisa Volume Pengerukan (m3)
        public decimal? InitialDredgingVolume { get; set; } // Volume Awal (m3)
        public decimal? RemainingWaterReclamationArea { get; set; } // Sisa Luas Reklamasi Perairan (Ha)
        public decimal? RemainingReclamationMaterialVolume { get; set; } // Sisa Volume Material Reklamasi (m3)
        [Column(TypeName = "text[]")]
        public string[] JustificationReasons { get; set; } // Alasan Justifikasi

        #endregion service-specific scalar data


        // Data dari OSS
        public string OssId { get; set; }
        public string OssLicenseId { get; set; } // Id izin dari oss
        public string OssLicenseNumber { get; set; } // Sama dengan permit number 
        public string OssLicenseCode { get; set; } // Kode layanan kemenhub
        public string OssRegionId { get; set; }
        public string OssProjectId { get; set; }
        public string OssProjectNumber { get; set; }
        public string OssProjectRegionId { get; set; }
        public string OssProjectAddress { get; set; }
        public string OssSector { get; set; }
        public string OssKbliDescription { get; set; }
        [Column(TypeName = "jsonb")]
        public string OssPersonInCharge { get; set; }
        public string OssKbliId { get; set; }


        // Payment
        [ForeignKey(nameof(FkPaymentId))]
        public Payment Payment { get; set; }
        public long? FkPaymentId { get; set; }

        // Company
        [ForeignKey(nameof(FkCompanyId))]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }

        [ForeignKey(nameof(FkOwnerId))]
        public Company Owner { get; set; }
        public string FkOwnerId { get; set; }

        // Region
        [ForeignKey(nameof(FkProjectRegionId))]
        public Region ProjectRegion { get; set; }
        public string FkProjectRegionId { get; set; }

        // renewal source
        [NotImported]
        [ForeignKey(nameof(FkRenewalSourceId))]
        public KerjaKerukReklamasi Source { get; set; }
        public long? FkRenewalSourceId { get; set; }

        [ForeignKey(nameof(FkPortId))]
        public Port Port { get; set; }
        public string? FkPortId { get; set; }

        [NotMapped]
        public string TaskId { get; set; }

        public List<KerjaKerukReklamasiDocument> Documents { get; set; } = [];
        public List<KerjaKerukReklamasiChecklist> Checklists { get; set; } = [];
        public List<KerjaKerukReklamasiEvaluator> Evaluators { get; set; } = [];
        public List<KerjaKerukReklamasiTransaction> Transactions { get; set; } = [];
        public List<KerjaKerukReklamasiNote> Notes { get; set; } = [];
        public List<KerjaKerukReklamasiBilling> Billings { get; set; } = [];
        public List<KerjaKerukReklamasiEsignLog> EsignLogs { get; set; } = [];

        public List<KerjaKerukReklamasiAuditor> Auditors { get; set; } = [];
        public List<KerjaKerukReklamasiActivity> Activities { get; set; } = [];
        public List<KerjaKerukReklamasiLocation> Locations { get; set; } = [];
        public List<KerjaKerukReklamasiKerukRegion> KerukRegions { get; set; } = [];
        public List<KerjaKerukReklamasiReklamasiRegion> ReklamasiRegions { get; set; } = [];
        public List<KerjaKerukReklamasiKerukEquipment> KerukEquipments { get; set; } = [];
        public List<KerjaKerukReklamasiReklamasiEquipment> ReklamasiEquipments { get; set; } = [];
    }
}
