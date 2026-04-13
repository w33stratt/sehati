using Newtonsoft.Json;
using System;

namespace Model.Report
{
	public class ReportCompanyDto
	{
		[JsonProperty("id")]
		public string Id { get; set; }

		[JsonProperty("nib")]
		public string Nib { get; set; }

		[JsonProperty("name")]
		public string Name { get; set; }

        [JsonProperty("npwp")]
        public string Npwp { get; set; }

        [JsonProperty("nibDate")]
		public DateTime NibDate { get; set; }
		
		[JsonProperty("email")]
		public string Email { get; set; }

		[JsonProperty("phoneNumber")]
		public string PhoneNumber { get; set; }

		[JsonProperty("address")]
		public string Address { get; set; }

		[JsonProperty("businessType")]
		public string BusinessType { get; set; }

		[JsonProperty("type")]
		public string Type { get; set; }

		[JsonProperty("region")]
		public ReportRegionDto Region { get; set; }

		[JsonProperty("fkRegionId")]
		public string FkRegionId { get; set; }
	}
}
