using Model.Common;
using Model.Interfaces;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.Salvage
{
    public class Salvage : BaseEntity<long>, ICamundaModel<SalvageStatus>,
        ILayananOss, IHasCompany, IHasPayment, IHasBillings<Salvage, SalvageBilling>
    {
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public DateTime? PermitExpiredDate { get; set; }
        public int? PermitExpiredMonths { get; set; }
        public int? PermitExpiredWeeks { get; set; }
        public int? PermitExpiredDays { get; set; }
        public DateTime? SubmissionDate { get; set; }


        // For camunda purpose
        public long? ProcessInstanceKey { get; set; }
        public long? ProcessInstanceVersion { get; set; }
        public SalvageStatus? LastStatus { get; set; }

        public string BusinessType { get; set; }
        public string ActivityObject { get; set; }
        public string ActivityImplementation { get; set; }
        public string ProjectAddress { get; set; }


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
        public string OssKbliId { get; set; }

        [ForeignKey(nameof(FkRegionId))]
        public Region Region { get; set; }
        public string FkRegionId { get; set; }

        [ForeignKey(nameof(FkPaymentId))]
        public Payment Payment { get; set; }
        public long? FkPaymentId { get; set; }

        [ForeignKey(nameof(FkCompanyId))]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }

        [ForeignKey(nameof(FkOwnerId))]
        public Company Owner { get; set; }
        public string FkOwnerId { get; set; }

        [NotMapped]
        public string TaskId { get; set; }

        public List<SalvageVessel> Vessels { get; set; } = [];
        public List<SalvageAuditor> Auditors { get; set; } = [];
        public List<SalvageCoordinate> Coordinates { get; set; } = [];
        public List<SalvageDocument> Documents { get; set; } = [];
        public List<SalvageChecklist> Checklists { get; set; } = [];
        public List<SalvageEvaluator> Evaluators { get; set; } = [];
        public List<SalvageTransaction> Transactions { get; set; } = [];
        public List<SalvageNote> Notes { get; set; } = [];
        public List<SalvageBilling> Billings { get; set; } = [];
        public List<SalvageEsignLog> EsignLogs { get; set; } = [];

    }
}
