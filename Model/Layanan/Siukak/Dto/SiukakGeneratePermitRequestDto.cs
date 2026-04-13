using Model.Report;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;

namespace Model.Layanan.Siukak.Dto
{
    public class SiukakGeneratePermitRequestDto 
    {
        public long Id { get; set; }
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public DateTime SubmissionDate { get; set; }
        public ReportCompanyDto Company { get; set; }
        public string FkCompanyId { get; set; }
        public ReportCompanyDto Owner { get; set; }
        public string FkOwnerId { get; set; }
        public string CompanyOwnerName { get; set; }
        public string CompanyOwnerAddress { get; set; }
        public List<ReportLayananDocumentDto> Documents { get; set; }
        public ReportEmployeeDto Signer { get; set; }
    }
}
