using Newtonsoft.Json;
using System;

namespace Model.Report
{
	public class ReportEmployeeDto
	{
		[JsonProperty("id")]
		public string Id { get; set; }

		[JsonProperty("nip")]
		public string Nip { get; set; }

		[JsonProperty("nik")]
		public string Nik { get; set; }

        [JsonProperty("name")]
		public string Name { get; set; }

        [JsonProperty("email")]
		public string Email { get; set; }

		[JsonProperty("phoneNumber")]
		public string PhoneNumber { get; set; }

		[JsonProperty("structuralPosition")]
		public string StructuralPosition { get; set; }

		[JsonProperty("functionalPosition")]
		public string FunctionalPosition { get; set; }

		[JsonProperty("isActive")]
		public bool IsActive { get; set; }

        [JsonProperty("deletedAt")]
		public DateTime DeletedAt { get; set; }

		[JsonProperty("fkSatuanKerjaId")]
		public string FkSatuanKerjaId { get; set; }

        [JsonProperty("satuanKerja")]
		public ReportSatuanKerjaDto SatuanKerja { get; set; }

        [JsonProperty("isPlt")]
        public bool IsPlt { get; set; }

        [JsonProperty("isPlh")]
        public bool IsPlh { get; set; }
    }
}
