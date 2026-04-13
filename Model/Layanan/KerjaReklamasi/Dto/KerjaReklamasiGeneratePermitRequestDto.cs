using MicrovacWebCore.Helpers;
using Model.Report;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;

namespace Model.Layanan.KerjaReklamasi.Dto
{
    [NotGenerated]
    public class KerjaReklamasiGeneratePermitRequestDto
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
		public string OssKbliId { get; set; }
		public ReportCompanyDto Company { get; set; }
		public string FkCompanyId { get; set; }
		public ReportCompanyDto Owner { get; set; }
		public string FkOwnerId { get; set; }
		public ReportEmployeeDto Signer { get; set; }
        public List<ReportLayananDocumentDto> Documents { get; set; } = [];
        #endregion common

        public string ActivityIssuer { get; set; }
        public string ActivityDocNumber { get; set; }
        public DateTime? ActivityDocDate { get; set; }

        public string CompanyField { get; set; } // bidang usaha perusahaan
        public string OtherTechnicalData { get; set; }
        public DredgingPortType PortType { get; set; }
        public DredgingPermitType PermitType { get; set; }
        public DumpingLocationType DumpingLocationType { get; set; }
        public string ProjectAddress { get; set; }
        public string NauticalChartNumber { get; set; }
        public string KbliId { get; set; }

        // Isian Evaluator
        public string PersonInCharge { get; set; }
        public string BusinessType { get; set; } // pelaku usaha
        public string Consideration { get; set; }
        public string ValidityPeriod { get; set; }
        public decimal? ReclamationArea { get; set; }
        public decimal? ReclamationMaterialArea { get; set; }
        public decimal? RemainingWaterReclamationArea { get; set; } // Sisa Luas Reklamasi Perairan (Ha)
        public decimal? RemainingReclamationMaterialVolume { get; set; } // Sisa Volume Material Reklamasi (m3)
        public string[] JustificationReasons { get; set; }

        public List<ReportRegionDescriptionDto> Regions { get; set; }
        public List<ReportSatuanKerjaDto> Auditors { get; set; }
        public List<ReportKerukActivityDto> Activities { get; set; }
        public List<ReportLocationCoordinateDto> Locations { get; set; }
        public List<ReportKerukEquipmentDto> Equipments { get; set; }

    }

}
