using Model.Common;
using Model.Interfaces;
using Model.Layanan.TERSUS.Base;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pembangunan
{
    public class BeritaAcaraPembangunanTersus : BaseEntity<long>, ICamundaModel<BeritaAcaraPembangunanTersusStatus>, IHasCompany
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
        public BeritaAcaraPembangunanTersusStatus? LastStatus { get; set; }
        public List<string> CompanyRepresentatives { get; set; } = [];

        // For camunda purpose
        public long? ProcessInstanceKey { get; set; }
        public long? ProcessInstanceVersion { get; set; }

        [NotMapped]
        public string TaskId { get; set; }

        public List<string> NavigationDistrictConclusions { get; set; } = [];
        public List<string> PortAuthorityConclusions { get; set; } = [];

        [ForeignKey(nameof(FkCompanyId))]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }

        [ForeignKey(nameof(FkOwnerId))]
        public Company Owner { get; set; }
        public string FkOwnerId { get; set; }

        [ForeignKey(nameof(FkTersusId))]
        public Tersus Tersus { get; set; }
        public long FkTersusId { get; set; }

        public List<BeritaAcaraPembangunanTersusDocument> Documents { get; set; } = [];
        public List<BeritaAcaraPembangunanTersusTransaction> Transactions { get; set; } = [];
        public List<BeritaAcaraPembangunanTersusAuditor> Auditors { get; set; } = [];
        public List<BeritaAcaraPembangunanTersusNote> Notes { get; set; } = [];
        public List<BeritaAcaraPembangunanTersusEsignLog> EsignLogs { get; set; } = [];
        public List<BeritaAcaraPembangunanTersusChecklist> Checklists { get; set; } = [];
        public List<PembangunanTersus> PembangunanTersuses { get; set; } = [];
    }
}
