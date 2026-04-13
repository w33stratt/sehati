using System;
using System.Collections.Generic;
using MicrovacWebCore.Helpers;
using Model.Report;
using Newtonsoft.Json;

namespace Model.Layanan.TERSUS.Pengoperasian.Dto
{
    [NotGenerated]
    public class PengoperasianTersusGenerateBeritaAcaraRequestDto
    {
        public long Id { get; set; }
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public bool IsPartial { get; set; }
        public int Revision { get; set; }
        public DateTime SubmissionDate { get; set; }
        public DateTime AuditDate { get; set; }
        public List<string> CompanyRepresentatives { get; set; }
        public List<string> NavigationDistrictConclusions { get; set; }
        public List<string> PortAuthorityConclusions { get; set; }
        public string PartialReason { get; set; }
        public string CastOffTestVesselName { get; set; }
        public string CastOffTestVesselWeight { get; set; }
        public string CastOffTestVesselLength { get; set; }
        public string CastOffTestVesselDraft { get; set; }
        public ReportCompanyDto Company { get; set; }
        public string FkCompanyId { get; set; }
        public ReportCompanyDto Owner { get; set; }
        public string FkOwnerId { get; set; }
        public ReportTersusDto SourceTersus { get; set; }
        public ReportTersusDto Tersus { get; set; }
        public List<ReportLayananDocumentDto> Documents { get; set; }
        public List<ReportAuditorDto> Auditors { get; set; }
        public ReportEmployeeDto Signer { get; set; }
    }
}
