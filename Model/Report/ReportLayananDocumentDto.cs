using Newtonsoft.Json;
using System;

namespace Model.Report
{
	public class ReportLayananDocumentDto
	{
		[JsonProperty("number")]
		public string Number { get; set; }

		[JsonProperty("date")]
		public DateTime? Date { get; set; }

		[JsonProperty("expiredDate")]
		public DateTime? ExpiredDate { get; set; }

		[JsonProperty("issuer")]
		public string Issuer { get; set; }

		[JsonProperty("description")]
		public string Description { get; set; }

		[JsonProperty("type")]
		public int Type { get; set; }

		[JsonProperty("id")]
		public long Id { get; set; }
		
		[JsonProperty("isLifetime")]
		public bool? IsLifetime { get; set; }
	}
}
