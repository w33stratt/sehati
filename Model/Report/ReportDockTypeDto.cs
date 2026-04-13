using Newtonsoft.Json;

namespace Model.Report
{
	public class ReportDockTypeDto
	{
		[JsonProperty("name")]
		public string Name { get; set; }

		[JsonProperty("id")]
		public long Id { get; set; }
	}
}