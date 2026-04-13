using Newtonsoft.Json;

namespace Model.Report
{
	public class ReportSatuanKerjaDto
	{
		[JsonProperty("id")]
		public string Id { get; set; }

		[JsonProperty("code")]
		public string Code { get; set; }

		[JsonProperty("name")]
		public string Name { get; set; }
	}
}