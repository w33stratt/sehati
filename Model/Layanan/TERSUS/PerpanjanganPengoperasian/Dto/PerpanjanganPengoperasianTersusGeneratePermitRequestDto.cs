using Model.Report;
using Newtonsoft.Json;
using System.Collections.Generic;
using System;
using MicrovacWebCore.Helpers;

namespace Model.Layanan.TERSUS.PerpanjanganPengoperasian.Dto
{
    [NotGenerated]
    public class PerpanjanganPengoperasianTersusGeneratePermitRequestDto
    {
        public long Id { get; set; }
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public DateTime? PermitExpiredDate { get; set; }
        public int Revision { get; set; }
        public DateTime SubmissionDate { get; set; }
        public string OssId { get; set; }
        public string OssLicenseId { get; set; }
        public string OssLicenseNumber { get; set; }
        public string OssLicenseCode { get; set; }
        public string OssProjectId { get; set; }
        public string OssProjectNumber { get; set; }
        public string OssProjectRegionId { get; set; }
        public string OssProjectAddress { get; set; }
        public string OssSector { get; set; }
        public string OssKbliDescription { get; set; }
        public string OssKbliId { get; set; }
        public ReportCompanyDto Company { get; set; }
        public string FkCompanyId { get; set; }
        public ReportCompanyDto Owner { get; set; }
        public string FkOwnerId { get; set; }
        public ReportTersusDto Tersus { get; set; }
        public ReportEmployeeDto Signer { get; set; }
        public List<ReportLayananDocumentDto> Documents { get; set; } = [];
        public List<string> AdditionalProvisions { get; set; } = [];
        public PerpanjanganPengoperasianTersusGenerateBeritaAcaraRequestDto BeritaAcara { get; set; }

        public string PreviousPermitNumber { get; set; }
        public DateTime? PreviousPermitDate { get; set; }
        public LayananType? PreviousPermitLayananType { get; set; }
    }
}
