using Model.Common;
using Model.Interfaces;
using Model.Layanan.TERSUS.Pembangunan;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO
{
    public class Eblanko : BaseEntity<long>, ICamundaModel<EblankoStatus>, IHasCompany, IHasPayment, IHasBillings<Eblanko, EblankoBilling>
    {
        public string Number { get; set; }
        public DateTime? SubmissionDate { get; set; }
        public EblankoStatus? LastStatus { get; set; }
        public EblankoCategory Category { get; set; }
        public EblankoCompanyType CompanyType { get; set; }

        // For non-user purpose
        public string BusinessSubject { get; set; }
        public string BusinessSubjectNpwp { get; set; }
        public string Note { get; set; }

        // For camunda purpose
        public long? ProcessInstanceKey { get; set; }
        public long? ProcessInstanceVersion { get; set; }

        [NotMapped]
        public string TaskId { get; set; }

        public string ApplicantName { get; set; }
        public string ApplicantAddress { get; set; }

        [ForeignKey(nameof(FkCompanyId))]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }

        [ForeignKey(nameof(FkOwnerId))]
        public Company Owner { get; set; }
        public string FkOwnerId { get; set; }

        [ForeignKey(nameof(FkSatuanKerjaId))]
        public SatuanKerja SatuanKerja { get; set; }
        public string FkSatuanKerjaId { get; set; }

        [ForeignKey(nameof(FkPaymentId))]
        public Payment Payment { get; set; }
        public long? FkPaymentId { get; set; }

        [ForeignKey(nameof(FkTreasurerId))]
        public Employee Treasurer { get; set; }
        public string? FkTreasurerId { get; set; }

        public EblankoPort Port { get; set; }
        public EblankoVessel Vessel { get; set; }

        // SERVICES
        public EblankoCargoService CargoService { get; set; }
        public EblankoConcessionService ConcessionService { get; set; }
        public EblankoGlobalService GlobalService { get; set; }
        public EblankoStevedoringService StevedoringService { get; set; }
        public EblankoMasterCableService MasterCableService { get; set; }
        public EblankoBerthingContributionService BerthingContributionService { get; set; }
        public EblankoPupService PupService { get; set; }

        // INFOS
        public List<EblankoEquipmentServiceInfo> EquipmentServiceInfos { get; set; } = [];
        public List<EblankoCargoServiceInfo> CargoServiceInfos { get; set; } = [];
        public List<EblankoVesselServiceInfo> VesselServiceInfos { get; set; } = [];
        public List<EblankoSbnpServiceInfo> SbnpServiceInfos { get; set; } = [];
        public List<EblankoVesselTrafficServiceInfo> VesselTrafficServiceInfos { get; set; } = [];
        public List<EblankoPortOtherServiceInfo> PortOtherServiceInfos { get; set; } = [];
        public List<EblankoConcessionServiceInfo> ConcessionServiceInfos { get; set; } = [];
        public List<EblankoGlobalServiceInfo> GlobalServiceInfos { get; set; } = [];
        public List<EblankoStevedoringServiceInfo> StevedoringServiceInfos { get; set; } = [];
        public List<EblankoBerthingContributionServiceInfo> BerthingContributionServiceInfos { get; set; } = [];
        public List<EblankoPupServiceInfo> PupServiceInfos { get; set; } = [];
        public List<EblankoWaterwayUsageServiceInfo> WaterwayUsageServiceInfos { get; set; } = [];

        public List<EblankoDocument> Documents { get; set; } = [];
        public List<EblankoTransaction> Transactions { get; set; } = [];
        public List<EblankoNote> Notes { get; set; } = [];
        public List<EblankoBilling> Billings { get; set; } = [];
    }
}
