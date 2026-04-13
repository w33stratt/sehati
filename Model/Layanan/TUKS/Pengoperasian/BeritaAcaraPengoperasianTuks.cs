using Model.Common;
using Model.Interfaces;
using Model.Layanan.TUKS.Base;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Pengoperasian
{
    public class BeritaAcaraPengoperasianTuks : BaseEntity<long>, ICamundaModel<BeritaAcaraPengoperasianTuksStatus>, IHasCompany
    {
        public string Key { get; set; }
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public int Revision { get; set; }
        public DateTime? SubmissionDate { get; set; }
        public DateTime AuditPlanDate { get; set; }
        public DateTime? AuditDate { get; set; }
        public BeritaAcaraPengoperasianTuksStatus? LastStatus { get; set; }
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

        [ForeignKey(nameof(FkTuksId))]
        public Tuks Tuks { get; set; }
        public long? FkTuksId { get; set; }

        [ForeignKey(nameof(FkSourceTuksId))]
        public Tuks SourceTuks { get; set; }
        public long? FkSourceTuksId { get; set; }

        public List<BeritaAcaraPengoperasianTuksDocument> Documents { get; set; } = [];
        public List<BeritaAcaraPengoperasianTuksTransaction> Transactions { get; set; } = [];
        public List<BeritaAcaraPengoperasianTuksAuditor> Auditors { get; set; } = [];
        public List<BeritaAcaraPengoperasianTuksNote> Notes { get; set; } = [];
        public List<BeritaAcaraPengoperasianTuksEsignLog> EsignLogs { get; set; } = [];
        public List<BeritaAcaraPengoperasianTuksChecklist> Checklists { get; set; } = [];
        public List<PengoperasianTuks> PengoperasianTukses { get; set; } = [];
    }
}
