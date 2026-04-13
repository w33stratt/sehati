using MicrovacWebCore.Helpers;
using Model.Common;
using Model.Interfaces;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.KerjaKeruk
{
    public class KerjaKeruk : BaseEntity<long>, ICamundaModel<KerjaKerukStatus>,
        ILayananOss, IHasCompany, IHasPayment, IHasBillings<KerjaKeruk, KerjaKerukBilling>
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

        // For camunda purpose
        public long? ProcessInstanceKey { get; set; }
        public long? ProcessInstanceVersion { get; set; }
        public KerjaKerukStatus? LastStatus { get; set; }

        // # form
        #region form inputs

        public string ActivityIssuer { get; set; }
        public string ActivityDocNumber { get; set; }
        public DateTime? ActivityDocDate { get; set; }

        public string OtherTechnicalData { get; set; }
        public DredgingPortType PortType { get; set; }
        public DredgingPermitType PermitType { get; set; }
        public DumpingLocationType DumpingLocationType { get; set; }
        public string ProjectAddress { get; set; }
        public string NauticalChartNumber { get; set; }

        // Isian Evaluator
        public string PersonInCharge { get; set; }
        public string BusinessType { get; set; }
        public string Consideration { get; set; }

        public DateTime? PermitExtensionExpiredDate { get; set; } // Masa Kegiatan Perpanjangan Pekerjaan Pengerukan
        public decimal? RemainingDredgingVolume { get; set; } // Sisa Volume Pengerukan (m3)
        public decimal? InitialDredgingVolume { get; set; } // Volume Awal (m3)
        [Column(TypeName = "text[]")]
        public string[] JustificationReasons { get; set; } // Alasan Justifikasi
        public string KbliId { get; set; }

        #endregion form inputs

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

        [NotImported]
        [ForeignKey(nameof(FkRenewalSourceId))]
        public KerjaKeruk Source { get; set; }
        public long? FkRenewalSourceId { get; set; }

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


        [NotMapped]
        public string TaskId { get; set; }

        public List<KerjaKerukRegion> Regions { get; set; } = [];
        public List<KerjaKerukAuditor> Auditors { get; set; } = [];
        public List<KerjaKerukActivity> Activities { get; set; } = [];
        public List<KerjaKerukLocation> Locations { get; set; } = [];
        public List<KerjaKerukEquipment> Equipments { get; set; } = [];
        public List<KerjaKerukDocument> Documents { get; set; } = [];
        public List<KerjaKerukChecklist> Checklists { get; set; } = [];
        public List<KerjaKerukEvaluator> Evaluators { get; set; } = [];
        public List<KerjaKerukTransaction> Transactions { get; set; } = [];
        public List<KerjaKerukNote> Notes { get; set; } = [];
        public List<KerjaKerukBilling> Billings { get; set; } = [];
        public List<KerjaKerukEsignLog> EsignLogs { get; set; } = [];

    }
}
