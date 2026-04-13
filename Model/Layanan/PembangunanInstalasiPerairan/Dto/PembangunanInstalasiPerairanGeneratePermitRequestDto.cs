using MicrovacWebCore.Helpers;
using Model.Report;
using System;
using System.Collections.Generic;

namespace Model.Layanan.PembangunanInstalasiPerairan.Dto
{
    [NotGenerated]
    public class PembangunanInstalasiPerairanGeneratePermitRequestDto
    {
		#region common
        public long Id { get; set; }
        public string Number { get; set; }
		public string PermitNumber { get; set; }
		public DateTime? PermitDate { get; set; }
		public DateTime? PermitExpiredDate { get; set; }
        public int? PermitExpiredMonths { get; set; }
        public int? PermitExpiredWeeks { get; set; }
        public int? PermitExpiredDays { get; set; }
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
		public string FkKbliId { get; set; }
		public string OssKbliId { get; set; }
		public ReportCompanyDto Company { get; set; }
		public string FkCompanyId { get; set; }
		public ReportCompanyDto Owner { get; set; }
		public string FkOwnerId { get; set; }
		public ReportEmployeeDto Signer { get; set; }
        public List<ReportLayananDocumentDto> Documents { get; set; } = [];
        #endregion common


        public string BusinessType { get; set; }
        public string ProjectAddress { get; set; }
        public string BuildFulfillment { get; set; }
        public string InstallationObject { get; set; }
        public string Security { get; set; }
        public List<ReportSatuanKerjaDto> Auditors { get; set; }
        public List<ReportAreaDto> BuildingLocations { get; set; }
        public List<ReportAreaDto> InstallationLocations { get; set; }
        public List<ReportDescriptionDto> Protections { get; set; }

    }

}
