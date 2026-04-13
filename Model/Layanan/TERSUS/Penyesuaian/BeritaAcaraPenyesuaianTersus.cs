using Model.Common;
using Model.Interfaces;
using Model.Layanan.TERSUS.Base;
using Model.Layanan.TUKS.Base;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Penyesuaian
{
    public class BeritaAcaraPenyesuaianTersus : BaseEntity<long>, ICamundaModel<BeritaAcaraPenyesuaianTersusStatus>, IHasCompany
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
        public BeritaAcaraPenyesuaianTersusStatus? LastStatus { get; set; }
        public List<string> CompanyRepresentatives { get; set; } = [];
        public PenyesuaianTersusCategory Category { get; set; }        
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

        [ForeignKey(nameof(FkTersusId))]
        public Tersus Tersus { get; set; }
        public long? FkTersusId { get; set; }

        [ForeignKey(nameof(FkSourceTersusId))]
        public Tersus SourceTersus { get; set; }
        public long? FkSourceTersusId { get; set; }

        // FOR TUKS MENJADI TERSUS
        [ForeignKey(nameof(FkSourceTuksId))]
        public Tuks SourceTuks { get; set; }
        public long? FkSourceTuksId { get; set; }

        public List<BeritaAcaraPenyesuaianTersusDocument> Documents { get; set; } = [];
        public List<BeritaAcaraPenyesuaianTersusTransaction> Transactions { get; set; } = [];
        public List<BeritaAcaraPenyesuaianTersusAuditor> Auditors { get; set; } = [];
        public List<BeritaAcaraPenyesuaianTersusNote> Notes { get; set; } = [];
        public List<BeritaAcaraPenyesuaianTersusEsignLog> EsignLogs { get; set; } = [];
        public List<BeritaAcaraPenyesuaianTersusChecklist> Checklists { get; set; } = [];
        public List<PenyesuaianTersus> PenyesuaianTersuses { get; set; } = [];
    }
}
