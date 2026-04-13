using Newtonsoft.Json;
using System.Collections.Generic;
using System;
using Model.Report;
using MicrovacWebCore.Helpers;
using Model.Layanan.TERSUS.Penyesuaian;

namespace Model.Layanan.TERSUS.Penyesuaian.Dto
{
    [NotGenerated]
    public class PenyesuaianTersusGenerateBeritaAcaraRequestDto
    {
        public long Id { get; set; }
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public PenyesuaianTersusCategory Category { get; set; }
        public int Revision { get; set; }
        public DateTime SubmissionDate { get; set; }
        public DateTime AuditDate { get; set; }
        public List<string> CompanyRepresentatives { get; set; }
        public List<string> NavigationDistrictConclusions { get; set; }
        public List<string> PortAuthorityConclusions { get; set; }
        public string Justifications { get; set; }
        public string CompanyNameOld { get; set; }
        public string CompanyNameNew { get; set; }

        public ReportCompanyDto Company { get; set; }
        public string FkCompanyId { get; set; }
        public ReportCompanyDto Owner { get; set; }
        public string FkOwnerId { get; set; }
        public ReportTersusDto SourceTersus { get; set; }
        public ReportTuksDto SourceTuks { get; set; }
        public ReportTersusDto Tersus { get; set; }
        public List<ReportLayananDocumentDto> Documents { get; set; }
        public List<ReportAuditorDto> Auditors { get; set; }
        public ReportEmployeeDto Signer { get; set; }
    }
}
