using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using Model.Common;
using Model.Interfaces;

namespace Model.Layanan.PembangunanInstalasiPerairan;

public class PembangunanInstalasiPerairan : BaseEntity<long>, ICamundaModel<PembangunanInstalasiPerairanStatus>,
    ILayananOss, IHasCompany, IHasPayment, IHasBillings<PembangunanInstalasiPerairan, PembangunanInstalasiPerairanBilling>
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
    public PembangunanInstalasiPerairanStatus? LastStatus { get; set; }

    public string BusinessType { get; set; }
    public string ProjectAddress { get; set; }
    public string BuildFulfillment { get; set; }
    public string InstallationObject { get; set; }
    public string Security { get; set; }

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

    public List<PembangunanInstalasiPerairanVessel> Vessels { get; set; } = [];
    public List<PembangunanInstalasiPerairanDocument> Documents { get; set; } = [];
    public List<PembangunanInstalasiPerairanChecklist> Checklists { get; set; } = [];
    public List<PembangunanInstalasiPerairanAuditor> Auditors { get; set; } = [];
    public List<PembangunanInstalasiPerairanEvaluator> Evaluators { get; set; } = [];
    public List<PembangunanInstalasiPerairanBuildingLocation> BuildingLocations { get; set; } = [];
    public List<PembangunanInstalasiPerairanInstallationLocation> InstallationLocations { get; set; } = [];
    public List<PembangunanInstalasiPerairanProtection> Protections { get; set; } = [];
    public List<PembangunanInstalasiPerairanBilling> Billings { get; set; } = [];
    public List<PembangunanInstalasiPerairanTransaction> Transactions { get; set; } = [];
    public List<PembangunanInstalasiPerairanNote> Notes { get; set; } = [];
    public List<PembangunanInstalasiPerairanEsignLog> EsignLogs { get; set; } = [];
}
