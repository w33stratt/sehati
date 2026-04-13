using Model.Common;
using Model.Interfaces;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.Siukak
{
    public class Siukak : BaseEntity<long>, ICamundaModel<SiukakStatus>,
        IHasCompany, IHasPayment, IHasBillings<Siukak, SiukakBilling>
    {
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public DateTime? SubmissionDate { get; set; }

        public long? ProcessInstanceKey { get; set; }
        public long? ProcessInstanceVersion { get; set; }
        public SiukakStatus? LastStatus { get; set; }

        public DateTime? AuditDate { get; set; }

        [Column(TypeName = "jsonb")]
        public string OssData { get; set; }

        [NotMapped]
        public string TaskId { get; set; }

        [ForeignKey(nameof(FkEvaluationPaymentId))]
        public Payment EvaluationPayment { get; set; }
        public long? FkEvaluationPaymentId { get; set; }

        [ForeignKey(nameof(FkPaymentId))]
        public Payment Payment { get; set; }
        public long? FkPaymentId { get; set; }

        [ForeignKey(nameof(FkCompanyId))]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }

        [ForeignKey(nameof(FkOwnerId))]
        public Company Owner { get; set; }
        public string FkOwnerId { get; set; }

        public string CompanyOwnerName { get; set; }
        public string CompanyOwnerAddress { get; set; }

        public bool IsNc { get; set; }
        public string FormNumber { get; set; } // Nomor Blanko

        public List<string> EvaluatorConclusions { get; set; } = [];
        public List<SiukakExpert> Experts { get; set; } = [];
        public List<SiukakDocument> Documents { get; set; } = [];
        public List<SiukakTransaction> Transactions { get; set; } = [];
        public List<SiukakEvaluator> Evaluators { get; set; } = [];
        public List<SiukakNote> Notes { get; set; } = [];
        public List<SiukakBilling> Billings { get; set; } = [];
        public List<SiukakEsignLog> EsignLogs { get; set; } = [];
        public List<SiukakChecklist> Checklists { get; set; } = [];
    }
}
