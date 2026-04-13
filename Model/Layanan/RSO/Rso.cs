using Model.Common;
using Model.Interfaces;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.RSO
{
    public class Rso : BaseEntity<long>, ICamundaModel<RsoStatus>, IHasCompany, IHasPayment, IHasBillings<Rso, RsoBilling>
    {
        public string Key { get; set; }
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public RsoCategories Category { get; set; }
        public DateTime? SubmissionDate { get; set; }
        public RsoStatus? LastStatus { get; set; }
        public DateTime? AuditDate { get; set; }
        public string AuditType { get; set; }
        public string Location { get; set; }
        public long? ProcessInstanceKey { get; set; }
        public long? ProcessInstanceVersion { get; set; }
        [NotMapped]
        public string TaskId { get; set; }

        [ForeignKey(nameof(FkCompanyId))]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }

        [ForeignKey(nameof(FkOwnerId))]
        public Company Owner { get; set; }
        public string FkOwnerId { get; set; }

        [ForeignKey(nameof(FkPaymentId))]
        public Payment Payment { get; set; }
        public long? FkPaymentId { get; set; }

        [ForeignKey(nameof(FkKbliId))]
        public Kbli Kbli { get; set; }
        public string FkKbliId { get; set; }

        public string LegalEntityValidation { get; set; }
        public string LegalEntityApprovalName { get; set; }
        public DateTime? LegalEntityApprovalDate { get; set; }
        public string CompanyLeaderName { get; set; }
        public string PersonInCharge { get; set; }

        #region Relationship
        public List<RsoDocument> Documents { get; set; } = [];
        public List<RsoTransaction> Transactions { get; set; } = [];
        public List<RsoNote> Notes { get; set; } = [];
        public List<RsoEsignLog> EsignLogs { get; set; } = [];
        public List<RsoChecklist> Checklists { get; set; } = [];
        public List<RsoBilling> Billings { get; set; } = [];
        public List<RsoEvaluator> Evaluators { get; set; } = [];
        public List<RsoExpert> Experts { get; set; } = [];
        #endregion
    }
}
