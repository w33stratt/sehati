using MicrovacWebCore.Helpers;
using Model.Common;
using Model.Interfaces;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaReklamasi
{
    public class KerjaReklamasi : BaseEntity<long>, ICamundaModel<KerjaReklamasiStatus>,
        ILayananOss, IHasCompany, IHasPayment, IHasBillings<KerjaReklamasi, KerjaReklamasiBilling>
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
        public KerjaReklamasiStatus? LastStatus { get; set; }


        // service-specific scalar data
        // # scalar
        #region service-specific scalar data

        public string ActivityIssuer { get; set; }
        public string ActivityDocNumber { get; set; }
        public DateTime? ActivityDocDate { get; set; }

        // Legalitas
        public string OldDeedNumber { get; set; }
        public string DeedApprovalNumber { get; set; }

        // Modal Perusahaan
        public InvestmentStatus InvestmentStatus { get; set; }
        public decimal TotalAuthorizedCapital { get; set; }
        public decimal TotalIssuedCapital { get; set; }
        public decimal CashCapital { get; set; }

        // Informasi Reklamasi
        public decimal ReclamationArea { get; set; }
        public decimal ReclamationMaterialArea { get; set; }

        // Informasi Lokasi Reklamasi
        public string ProjectAddress { get; set; }

        public string OtherTechnicalData { get; set; }
        public DredgingPortType PortType { get; set; }
        public DredgingPermitType PermitType { get; set; }
        public DumpingLocationType DumpingLocationType { get; set; }
        public string NauticalChartNumber { get; set; }

        // Isian Evaluator
        public string PersonInCharge { get; set; }
        public string BusinessType { get; set; } // pelaku usaha
        public string Consideration { get; set; }
        public decimal Area { get; set; }
        public decimal Volume { get; set; }

        public DateTime? PermitExtensionExpiredDate { get; set; } // Masa Kegiatan Perpanjangan Pekerjaan Reklamasi
        public decimal? RemainingWaterReclamationArea { get; set; } // Sisa Luas Reklamasi Perairan (Ha)
        public decimal? RemainingReclamationMaterialVolume { get; set; } // Sisa Volume Material Reklamasi (m3)
        [Column(TypeName = "text[]")]
        public string[] JustificationReasons { get; set; } // Alasan Justifikasi

        #endregion service-specific scalar data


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

        // service-specific entity data
        // # entity
        #region service-specific entity data

        // Region
        [ForeignKey(nameof(FkProjectRegionId))]
        public Region ProjectRegion { get; set; }
        public string FkProjectRegionId { get; set; }

        // renewal source
        [NotImported]
        [ForeignKey(nameof(FkRenewalSourceId))]
        public KerjaReklamasi Source { get; set; }
        public long? FkRenewalSourceId { get; set; }

        // Informasi Lokasi Reklamasi
        [ForeignKey(nameof(FkPortId))]
        public Port Port { get; set; }
        public string? FkPortId { get; set; }

        #endregion service-specific entity data


        [NotMapped]
        public string TaskId { get; set; }

        public List<KerjaReklamasiDocument> Documents { get; set; } = [];
        public List<KerjaReklamasiChecklist> Checklists { get; set; } = [];
        public List<KerjaReklamasiEvaluator> Evaluators { get; set; } = [];
        public List<KerjaReklamasiTransaction> Transactions { get; set; } = [];
        public List<KerjaReklamasiNote> Notes { get; set; } = [];
        public List<KerjaReklamasiBilling> Billings { get; set; } = [];
        public List<KerjaReklamasiEsignLog> EsignLogs { get; set; } = [];

        // service-specific collection data
        // # collection
        #region service-specific collection data

        public List<KerjaReklamasiRegions> Regions { get; set; } = [];
        public List<KerjaReklamasiAuditor> Auditors { get; set; } = [];
        public List<KerjaReklamasiActivity> Activities { get; set; } = [];
        public List<KerjaReklamasiLocation> Locations { get; set; } = [];
        public List<KerjaReklamasiEquipment> Equipments { get; set; } = [];

        #endregion service-specific collection data
    }
}
