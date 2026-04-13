using Model.Common;
using Model.Report;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;

namespace Model.Layanan.PemanfaatanGarisPantai.Dto
{
    public class PemanfaatanGarisPantaiGeneratePermitRequestDto
    {
        public long Id { get; set; }
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public PemanfaatanGarisPantaiCategories Category { get; set; }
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
        public string PersonInCharge { get; set; }
        public ReportSatuanKerjaDto PortAuthority { get; set; }
        public List<ReportDockDto> Docks { get; set; }
        public List<ReportLayananDocumentDto> Documents { get; set; }
        public ReportEmployeeDto Signer { get; set; }
    }
}
