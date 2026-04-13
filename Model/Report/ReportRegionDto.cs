using Newtonsoft.Json;

namespace Model.Report
{
	public class ReportRegionDto
	{
		[JsonProperty("name")]
		public string Name { get; set; }

		[JsonProperty("type")]
		public int Type { get; set; }

		[JsonProperty("isKelurahan")]
		public bool IsKelurahan { get; set; }

		[JsonProperty("parent")]
		public ReportRegionDto Parent { get; set; }

		[JsonProperty("fkParentId")]
		public string FkParentId { get; set; }

		[JsonProperty("id")]
		public string Id { get; set; }
	}
}