using Model.Common;
using Model.Interfaces;
using Model.Layanan.TERSUS.Base;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengoperasian
{
    public class BeritaAcaraPengoperasianTersus : BaseEntity<long>, ICamundaModel<BeritaAcaraPengoperasianTersusStatus>, IHasCompany
    {
        public string Key { get; set; }
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public int Revision { get; set; }
        public DateTime? SubmissionDate { get; set; }
        public DateTime AuditPlanDate { get; set; }
        public DateTime? AuditDate { get; set; }
        public BeritaAcaraPengoperasianTersusStatus? LastStatus { get; set; }
        public List<string> CompanyRepresentatives { get; set; } = [];

        // For camunda purpose
        public long? ProcessInstanceKey { get; set; }
        public long? ProcessInstanceVersion { get; set; }

        [NotMapped]
        public string TaskId { get; set; }

        public bool IsPartial { get; set; }

        // Conclusions
        public List<string> PortAuthorityConclusions { get; set; } = [];
        public string PartialReason { get; set; }

        [ForeignKey(nameof(FkCompanyId))]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }

        // Vessel
        public string CastOffTestVesselName { get; set; }
        public string CastOffTestVesselWeight { get; set; }
        public string CastOffTestVesselLength { get; set; }
        public string CastOffTestVesselDraft { get; set; }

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

        public List<BeritaAcaraPengoperasianTersusDocument> Documents { get; set; } = [];
        public List<BeritaAcaraPengoperasianTersusTransaction> Transactions { get; set; } = [];
        public List<BeritaAcaraPengoperasianTersusAuditor> Auditors { get; set; } = [];
        public List<BeritaAcaraPengoperasianTersusNote> Notes { get; set; } = [];
        public List<BeritaAcaraPengoperasianTersusEsignLog> EsignLogs { get; set; } = [];
        public List<BeritaAcaraPengoperasianTersusChecklist> Checklists { get; set; } = [];
        public List<PengoperasianTersus> PengoperasianTersuses { get; set; } = [];
    }
}
