using Model.Report;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;

namespace Model.Layanan.KerjaKeruk.Dto
{
    public class KerjaKerukGeneratePermitRequestDto
    {
        #region common
        public string Number { get; set; }
        public string PermitNumber { get; set; }
        public DateTime? PermitDate { get; set; }
        public DateTime? PermitExpiredDate { get; set; }
        public int? PermitExpiredMonths { get; set; }
        public int? PermitExpiredWeeks { get; set; }
        public int? PermitExpiredDays { get; set; }
        public DateTime SubmissionDate { get; set; }
        public ReportCompanyDto Company { get; set; }
        public string FkCompanyId { get; set; }
        public ReportCompanyDto Owner { get; set; }
        public string FkOwnerId { get; set; }
        public List<ReportLayananDocumentDto> Documents { get; set; }
        public long Id { get; set; }
        public DredgingPermitType PermitType { get; set; }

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

        public string CertificateCompanyName { get; set; }
        public string CertificateCompanyAddress { get; set; }
        public string CertificateKBLI { get; set; }
        public string CertificateDredgingLocation { get; set; }
        public string CertificateValidityPeriod { get; set; }
        public string CertificateConsideration { get; set; }
        public string ContractNumber { get; set; }
        public string ContractDate { get; set; }
        public string ContractCompany { get; set; }
        public string ContractCompanyOther { get; set; }
        public string NauticalChartNumber { get; set; }
        #endregion

        public string ActivityIssuer { get; set; }
        public string ActivityDocNumber { get; set; }
        public DateTime? ActivityDocDate { get; set; }

        public string CompanyField { get; set; } // bidang usaha perusahaan
        public string OtherTechnicalData { get; set; }
        public string KbliId { get; set; }

        // Isian Evaluator
        public string PersonInCharge { get; set; }
        public string BusinessType { get; set; }
        public string Consideration { get; set; }
        public string[] JustificationReasons { get; set; }


        public List<ReportSatuanKerjaDto> Auditors { get; set; }
        public List<ReportKerukActivityDto> Activities { get; set; }
        public List<ReportLocationCoordinateDto> Locations { get; set; }
        public List<ReportKerukEquipmentDto> Equipments { get; set; }
        public List<ReportRegionDescriptionDto> Regions { get; set; }


        public ReportEmployeeDto Signer { get; set; }
    }

}
