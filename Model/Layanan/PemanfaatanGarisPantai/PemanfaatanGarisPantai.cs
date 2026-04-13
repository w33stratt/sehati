using Model.Common;
using Model.Interfaces;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.PemanfaatanGarisPantai
{
    public class PemanfaatanGarisPantai : BaseEntity<long>, ICamundaModel<PemanfaatanGarisPantaiStatus>, IHasCompany
    {
        public string Key { get; set; }
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public PemanfaatanGarisPantaiCategories Category { get; set; }
        public DateTime? SubmissionDate { get; set; }
        public PemanfaatanGarisPantaiStatus? LastStatus { get; set; }
        public string PersonInCharge { get; set; }
        public string BusinessType { get; set; }               

        public long? ProcessInstanceKey { get; set; }
        public long? ProcessInstanceVersion { get; set; }

        [NotMapped]
        public string TaskId { get; set; }

        [ForeignKey(nameof(FkCompanyId))]
        public Company Company { get; set; }
        public string FkCompanyId { get; set; }
        public List<string> CompanyRepresentatives { get; set; } = [];

        [ForeignKey(nameof(FkOwnerId))]
        public Company Owner { get; set; }
        public string FkOwnerId { get; set; }

        #region Lokasi
        [ForeignKey(nameof(FkProjectRegionId))]
        public Region ProjectRegion { get; set; }
        public string FkProjectRegionId { get; set; }
        public string ProjectAddress { get; set; }
        #endregion

        #region Port
        [ForeignKey(nameof(FkPortId))]
        public Port Port { get; set; }
        public string FkPortId { get; set; }
        #endregion

        #region Penyelenggara Pelabuhan
        [ForeignKey(nameof(FkPortAuthority))]
        public SatuanKerja PortAuthority { get; set; }
        public string FkPortAuthority { get; set; }
        #endregion

        #region Relationship
        public List<PemanfaatanGarisPantaiDocument> Documents { get; set; } = [];
        public List<PemanfaatanGarisPantaiTransaction> Transactions { get; set; } = [];
        public List<PemanfaatanGarisPantaiEvaluator> Evaluators { get; set; } = [];
        public List<PemanfaatanGarisPantaiNote> Notes { get; set; } = [];
        public List<PemanfaatanGarisPantaiEsignLog> EsignLogs { get; set; } = [];
        public List<PemanfaatanGarisPantaiChecklist> Checklists { get; set; } = [];
        public List<PemanfaatanGarisPantaiDock> Docks { get; set; } = [];
        #endregion
    }
}
