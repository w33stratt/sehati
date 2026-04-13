using Model.Common;
using Model.Interfaces;
using Model.Layanan.TERSUS.Base;
using Model.Layanan.TUKS.Base;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TUKS.Penyesuaian
{
    public class BeritaAcaraPenyesuaianTuks : BaseEntity<long>, ICamundaModel<BeritaAcaraPenyesuaianTuksStatus>, IHasCompany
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
        public BeritaAcaraPenyesuaianTuksStatus? LastStatus { get; set; }
        public List<string> CompanyRepresentatives { get; set; } = [];
        public PenyesuaianTuksCategory Category { get; set; }
        public string Justifications { get; set; }
        public string PemindahanAsetToken { get; set; }
        public string CompanyNameOld { get; set; }
        public string CompanyNameNew { get; set; }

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
        public long? FkTuksId { get; set; }

        [ForeignKey(nameof(FkSourceTuksId))]
        public Tuks SourceTuks { get; set; }
        public long? FkSourceTuksId { get; set; }

        // FOR TERSUS MENJADI TUKS
        [ForeignKey(nameof(FkSourceTersusId))]
        public Tersus SourceTersus { get; set; }
        public long? FkSourceTersusId { get; set; }

        public List<BeritaAcaraPenyesuaianTuksDocument> Documents { get; set; } = [];
        public List<BeritaAcaraPenyesuaianTuksTransaction> Transactions { get; set; } = [];
        public List<BeritaAcaraPenyesuaianTuksAuditor> Auditors { get; set; } = [];
        public List<BeritaAcaraPenyesuaianTuksNote> Notes { get; set; } = [];
        public List<BeritaAcaraPenyesuaianTuksEsignLog> EsignLogs { get; set; } = [];
        public List<BeritaAcaraPenyesuaianTuksChecklist> Checklists { get; set; } = [];
        public List<PenyesuaianTuks> PenyesuaianTukses { get; set; } = [];
    }
}
