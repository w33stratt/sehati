using Model.Common;
using Model.Interfaces;
using Model.Layanan.TUKS.Base;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.PerpanjanganPembangunan
{
    public class BeritaAcaraPerpanjanganPembangunanTuks : BaseEntity<long>, ICamundaModel<BeritaAcaraPerpanjanganPembangunanTuksStatus>, IHasCompany
    {
        public string Key { get; set; }
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public int Revision { get; set; }
        public DateTime? SubmissionDate { get; set; }
        public DateTime AuditPlanDate { get; set; }
        public DateTime? AuditDate { get; set; }
        public BeritaAcaraPerpanjanganPembangunanTuksStatus? LastStatus { get; set; }
        public List<string> CompanyRepresentatives { get; set; } = [];
        public string LateReason { get; set; }

        // For camunda purpose
        public long? ProcessInstanceKey { get; set; }
        public long? ProcessInstanceVersion { get; set; }

        [NotMapped]
        public string TaskId { get; set; }

        // Conclusions
        public List<string> PortAuthorityConclusions { get; set; } = [];
        public List<string> NavigationDistrictConclusions { get; set; } = [];

        [ForeignKey(nameof(FkCompanyId))]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }

        // For data access
        [ForeignKey(nameof(FkOwnerId))]
        public Company Owner { get; set; }
        public string FkOwnerId { get; set; }

        [ForeignKey(nameof(FkTuksId))]
        public Tuks Tuks { get; set; }
        public long? FkTuksId { get; set; }

        [ForeignKey(nameof(FkSourceTuksId))]
        public Tuks SourceTuks { get; set; }
        public long? FkSourceTuksId { get; set; }

        public List<BeritaAcaraPerpanjanganPembangunanTuksDocument> Documents { get; set; } = [];
        public List<BeritaAcaraPerpanjanganPembangunanTuksTransaction> Transactions { get; set; } = [];
        public List<BeritaAcaraPerpanjanganPembangunanTuksAuditor> Auditors { get; set; } = [];
        public List<BeritaAcaraPerpanjanganPembangunanTuksNote> Notes { get; set; } = [];
        public List<BeritaAcaraPerpanjanganPembangunanTuksEsignLog> EsignLogs { get; set; } = [];
        public List<BeritaAcaraPerpanjanganPembangunanTuksChecklist> Checklists { get; set; } = [];
        public List<PerpanjanganPembangunanTuks> PerpanjanganPembangunanTukses { get; set; } = [];
    }
}
