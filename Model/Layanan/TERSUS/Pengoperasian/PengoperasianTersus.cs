using Model.Common;
using Model.Interfaces;
using Model.Layanan.TERSUS.Base;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.TERSUS.Pengoperasian
{
    public class PengoperasianTersus : BaseEntity<long>, ICamundaModel<PengoperasianTersusStatus>, ILayananOss,
        IHasCompany
    {
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public DateTime? PermitExpiredDate { get; set; }
        public int? PermitExpiredMonths { get; set; }
        public DateTime? SubmissionDate { get; set; }

        public long? ProcessInstanceKey { get; set; }
        public long? ProcessInstanceVersion { get; set; }
        public PengoperasianTersusStatus? LastStatus { get; set; }

        public List<string> AdditionalProvisions { get; set; } = [];

        // Data dari OSS
        public string OssId { get; set; }
        public string OssLicenseId { get; set; } // Id izin dari oss
        public string OssLicenseNumber { get; set; } // Sama dengan permit number 
        public string OssLicenseCode { get; set; } // Kode layanan kemenhub
        public string OssRegionId { get; set; }
        public string OssProjectId { get; set; }
        public string OssProjectNumber { get; set; }
        public string OssProjectRegionId { get; set; }
        public string OssProjectAddress { get; set; }
        public string OssSector { get; set; }
        public string OssKbliDescription { get; set; }
        public string OssKbliId { get; set; }

        [ForeignKey(nameof(FkCompanyId))]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }

        // For data access
        [ForeignKey(nameof(FkOwnerId))]
        public Company Owner { get; set; }
        public string FkOwnerId { get; set; }

        [ForeignKey(nameof(FkBeritaAcaraId))]
        public BeritaAcaraPengoperasianTersus BeritaAcara { get; set; }
        public long? FkBeritaAcaraId { get; set; }

        [ForeignKey(nameof(FkTersusId))]
        public Tersus Tersus { get; set; }
        public long? FkTersusId { get; set; }

        [ForeignKey(nameof(FkSourceTersusId))]
        public Tersus SourceTersus { get; set; }
        public long? FkSourceTersusId { get; set; }

        [NotMapped]
        public string TaskId { get; set; }

        public bool IsPartial { get; set; }

        public List<PengoperasianTersusDocument> Documents { get; set; } = [];
        public List<PengoperasianTersusTransaction> Transactions { get; set; } = [];
        public List<PengoperasianTersusEvaluator> Evaluators { get; set; } = [];
        public List<PengoperasianTersusNote> Notes { get; set; } = [];
        public List<PengoperasianTersusEsignLog> EsignLogs { get; set; } = [];
        public List<PengoperasianTersusChecklist> Checklists { get; set; } = [];
    }
}
