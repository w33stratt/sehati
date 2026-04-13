using Model.Common;
using Model.Interfaces;
using Model.Layanan.TERSUS.Base;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.PerpanjanganPengoperasian
{
    public class PerpanjanganPengoperasianTersus : BaseEntity<long>, ICamundaModel<PerpanjanganPengoperasianTersusStatus>, ILayananOss,
        IHasCompany, IHasPayment, IHasBillings<PerpanjanganPengoperasianTersus, PerpanjanganPengoperasianTersusBilling>
    {
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public DateTime? PermitExpiredDate { get; set; }
        public int? PermitExpiredMonths { get; set; }
        public DateTime? SubmissionDate { get; set; }

        public long? ProcessInstanceKey { get; set; }
        public long? ProcessInstanceVersion { get; set; }
        public PerpanjanganPengoperasianTersusStatus? LastStatus { get; set; }

        public List<string> AdditionalProvisions { get; set; } = [];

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

        [ForeignKey(nameof(FkPaymentId))]
        public Payment Payment { get; set; }
        public long? FkPaymentId { get; set; }

        [ForeignKey(nameof(FkCompanyId))]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }

        // For data access
        [ForeignKey(nameof(FkOwnerId))]
        public Company Owner { get; set; }
        public string FkOwnerId { get; set; }

        [ForeignKey(nameof(FkBeritaAcaraId))]
        public BeritaAcaraPerpanjanganPengoperasianTersus BeritaAcara { get; set; }
        public long? FkBeritaAcaraId { get; set; }

        [ForeignKey(nameof(FkTersusId))]
        public Tersus Tersus { get; set; }
        public long? FkTersusId { get; set; }

        [ForeignKey(nameof(FkSourceTersusId))]
        public Tersus SourceTersus { get; set; }
        public long? FkSourceTersusId { get; set; }

        [NotMapped]
        public string TaskId { get; set; }

        public List<PerpanjanganPengoperasianTersusDocument> Documents { get; set; } = [];
        public List<PerpanjanganPengoperasianTersusTransaction> Transactions { get; set; } = [];
        public List<PerpanjanganPengoperasianTersusEvaluator> Evaluators { get; set; } = [];
        public List<PerpanjanganPengoperasianTersusNote> Notes { get; set; } = [];
        public List<PerpanjanganPengoperasianTersusBilling> Billings { get; set; } = [];
        public List<PerpanjanganPengoperasianTersusEsignLog> EsignLogs { get; set; } = [];
        public List<PerpanjanganPengoperasianTersusChecklist> Checklists { get; set; } = [];
    }
}
