using Model.Common;
using Model.Interfaces;
using Model.Layanan.TUKS.Base;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPengoperasian
{
    public class PerpanjanganPengoperasianTuks : BaseEntity<long>, ICamundaModel<PerpanjanganPengoperasianTuksStatus>, ILayananOss,
        IHasCompany, IHasPayment, IHasBillings<PerpanjanganPengoperasianTuks, PerpanjanganPengoperasianTuksBilling>
    {
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public DateTime? PermitExpiredDate { get; set; }
        public int? PermitExpiredMonths { get; set; }
        public DateTime? SubmissionDate { get; set; }

        public long? ProcessInstanceKey { get; set; }
        public long? ProcessInstanceVersion { get; set; }
        public PerpanjanganPengoperasianTuksStatus? LastStatus { get; set; }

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
        public BeritaAcaraPerpanjanganPengoperasianTuks BeritaAcara { get; set; }
        public long? FkBeritaAcaraId { get; set; }

        [ForeignKey(nameof(FkTuksId))]
        public Tuks Tuks { get; set; }
        public long? FkTuksId { get; set; }

        [ForeignKey(nameof(FkSourceTuksId))]
        public Tuks SourceTuks { get; set; }
        public long? FkSourceTuksId { get; set; }

        [NotMapped]
        public string TaskId { get; set; }

        public List<PerpanjanganPengoperasianTuksDocument> Documents { get; set; } = [];
        public List<PerpanjanganPengoperasianTuksTransaction> Transactions { get; set; } = [];
        public List<PerpanjanganPengoperasianTuksEvaluator> Evaluators { get; set; } = [];
        public List<PerpanjanganPengoperasianTuksNote> Notes { get; set; } = [];
        public List<PerpanjanganPengoperasianTuksBilling> Billings { get; set; } = [];
        public List<PerpanjanganPengoperasianTuksEsignLog> EsignLogs { get; set; } = [];
        public List<PerpanjanganPengoperasianTuksChecklist> Checklists { get; set; } = [];
    }
}
