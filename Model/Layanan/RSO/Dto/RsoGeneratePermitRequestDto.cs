using Model.Common;
using Model.Report;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;

namespace Model.Layanan.RSO.Dto
{
    public class RsoGeneratePermitRequestDto
    {
        public long Id { get; set; }
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public RsoCategories Category { get; set; }
        public DateTime? PermitDate { get; set; }
        public DateTime? SubmissionDate { get; set; }
        public ReportCompanyDto Company { get; set; }
        public string FkCompanyId { get; set; }
        public ReportCompanyDto Owner { get; set; }
        public string ProjectAddress { get; set; }
        public Region ProjectRegion { get; set; }
        public string FkProjectRegionId { get; set; }
        public string FkOwnerId { get; set; }
        public string BusinessType { get; set; }
        public string AuditType { get; set; }
        public DateTime? AuditDate { get; set; }
        public string Location { get; set; }
        public string LegalEntityValidation { get; set; }
        public string LegalEntityApprovalName { get; set; }
        public DateTime? LegalEntityApprovalDate { get; set; }
        public string CompanyLeaderName { get; set; }
        public string PersonInCharge { get; set; }
        public List<ReportLayananDocumentDto> Documents { get; set; }
        public List<ReportRsoExpertDto> Experts { get; set; }
        public ReportEmployeeDto Signer { get; set; }
    }
}
