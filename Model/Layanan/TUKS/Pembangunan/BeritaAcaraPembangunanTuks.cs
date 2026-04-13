using Model.Common;
using Model.Interfaces;
using Model.Layanan.TUKS.Base;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pembangunan
{
    public class BeritaAcaraPembangunanTuks : BaseEntity<long>, ICamundaModel<BeritaAcaraPembangunanTuksStatus>, IHasCompany
    {
        public string Key { get; set; }
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public string NavigationDistrictPermitNumber { get; set; }
        public int Revision { get; set; }
        public DateTime? SubmissionDate { get; set; }
        public DateTime AuditPlanDate { get; set; }
        public DateTime? AuditDate { get; set; }
        public BeritaAcaraPembangunanTuksStatus? LastStatus { get; set; }
        public List<string> CompanyRepresentatives { get; set; } = [];

        // For camunda purpose
        public long? ProcessInstanceKey { get; set; }
        public long? ProcessInstanceVersion { get; set; }

        [NotMapped]
        public string TaskId { get; set; }

        // Conclusions
        public List<string> NavigationDistrictConclusions { get; set; } = [];
        public List<string> PortAuthorityConclusions { get; set; } = [];

        [ForeignKey(nameof(FkCompanyId))]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }

        // For data access
        [ForeignKey(nameof(FkOwnerId))]
        public Company Owner { get; set; }
        public string FkOwnerId { get; set; }

        [ForeignKey(nameof(FkTuksId))]
        public Tuks Tuks { get; set; }
        public long FkTuksId { get; set; }

        public List<BeritaAcaraPembangunanTuksDocument> Documents { get; set; } = [];
        public List<BeritaAcaraPembangunanTuksTransaction> Transactions { get; set; } = [];
        public List<BeritaAcaraPembangunanTuksAuditor> Auditors { get; set; } = [];
        public List<BeritaAcaraPembangunanTuksNote> Notes { get; set; } = [];
        public List<BeritaAcaraPembangunanTuksEsignLog> EsignLogs { get; set; } = [];
        public List<BeritaAcaraPembangunanTuksChecklist> Checklists { get; set; } = [];
        public List<PembangunanTuks> PembangunanTukses { get; set; } = [];
    }
}
