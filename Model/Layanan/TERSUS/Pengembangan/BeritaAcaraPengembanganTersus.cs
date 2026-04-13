using Model.Common;
using Model.Interfaces;
using Model.Layanan.TERSUS.Base;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengembangan
{
    public class BeritaAcaraPengembanganTersus : BaseEntity<long>, ICamundaModel<BeritaAcaraPengembanganTersusStatus>, IHasCompany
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
        public BeritaAcaraPengembanganTersusStatus? LastStatus { get; set; }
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

        [ForeignKey(nameof(FkTersusId))]
        public Tersus Tersus { get; set; }
        public long? FkTersusId { get; set; }

        [ForeignKey(nameof(FkSourceTersusId))]
        public Tersus SourceTersus { get; set; }
        public long? FkSourceTersusId { get; set; }

        public List<BeritaAcaraPengembanganTersusDocument> Documents { get; set; } = [];
        public List<BeritaAcaraPengembanganTersusTransaction> Transactions { get; set; } = [];
        public List<BeritaAcaraPengembanganTersusAuditor> Auditors { get; set; } = [];
        public List<BeritaAcaraPengembanganTersusNote> Notes { get; set; } = [];
        public List<BeritaAcaraPengembanganTersusEsignLog> EsignLogs { get; set; } = [];
        public List<BeritaAcaraPengembanganTersusChecklist> Checklists { get; set; } = [];
        public List<PengembanganTersus> PengembanganTersuses { get; set; } = [];
    }
}
