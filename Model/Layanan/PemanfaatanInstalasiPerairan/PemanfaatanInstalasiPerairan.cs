using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;
using Model.Interfaces;

namespace Model.Layanan.PemanfaatanInstalasiPerairan;

public class PemanfaatanInstalasiPerairan : BaseEntity<long>, ICamundaModel<PemanfaatanInstalasiPerairanStatus>,
    ILayananOss, IHasCompany, IHasPayment, IHasBillings<PemanfaatanInstalasiPerairan, PemanfaatanInstalasiPerairanBilling>
{
    public string Number { get; set; }
    public string PermitNumber { get; set; }
    public DateTime? PermitDate { get; set; }
    public DateTime? PermitExpiredDate { get; set; }
    public int? PermitExpiredMonths { get; set; }
    public int? PermitExpiredWeeks { get; set; }
    public int? PermitExpiredDays { get; set; }
    public DateTime? SubmissionDate { get; set; }

    // For camunda purpose
    public long? ProcessInstanceKey { get; set; }
    public long? ProcessInstanceVersion { get; set; }
    public PemanfaatanInstalasiPerairanStatus? LastStatus { get; set; }

    public string BusinessType { get; set; }
    public string ProjectAddress { get; set; }

    // Informasi dokumen terkait
    public string PermitFulfillment { get; set; }
    public string InstallationObject { get; set; }
    public string RelatedDocNumber { get; set; }
    public DateTime? RelatedDocDate { get; set; }

    public string OssId { get; set; }
    public string OssLicenseId { get; set; }
    public string OssLicenseNumber { get; set; }
    public string OssLicenseCode { get; set; }
    public string OssRegionId { get; set; }
    public string OssProjectId { get; set; }
    public string OssProjectNumber { get; set; }
    public string OssProjectRegionId { get; set; }
    public string OssProjectAddress { get; set; }
    public string OssSector { get; set; }
    public string OssKbliDescription { get; set; }
    public string OssKbliId { get; set; }


    [ForeignKey(nameof(FkPaymentId))]
    public Payment Payment { get; set; }
    public long? FkPaymentId { get; set; }

    [ForeignKey(nameof(FkCompanyId))]
    public Company Company { get; set; }
    public string FkCompanyId { get; set; }

    [ForeignKey(nameof(FkOwnerId))]
    public Company Owner { get; set; }
    public string FkOwnerId { get; set; }

    [NotMapped]
    public string TaskId { get; set; }

    public List<PemanfaatanInstalasiPerairanVessel> Vessels { get; set; } = [];
    public List<PemanfaatanInstalasiPerairanAuditor> Auditors { get; set; } = [];
    public List<PemanfaatanInstalasiPerairanEvaluator> Evaluators { get; set; } = [];
    public List<PemanfaatanInstalasiPerairanDocument> Documents { get; set; } = [];
    public List<PemanfaatanInstalasiPerairanChecklist> Checklists { get; set; } = [];
    public List<PemanfaatanInstalasiPerairanBilling> Billings { get; set; } = [];
    public List<PemanfaatanInstalasiPerairanTransaction> Transactions { get; set; } = [];
    public List<PemanfaatanInstalasiPerairanNote> Notes { get; set; } = [];
    public List<PemanfaatanInstalasiPerairanEsignLog> EsignLogs { get; set; } = [];
}
