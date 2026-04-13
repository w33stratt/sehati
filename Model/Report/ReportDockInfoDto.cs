using Newtonsoft.Json;

namespace Model.Report
{
	public class ReportDockInfoDto
	{
		[JsonProperty("key")]
		public string Key { get; set; }

		[JsonProperty("stringValue")]
		public string StringValue { get; set; }

		[JsonProperty("numberValue")]
		public decimal? NumberValue { get; set; }

		[JsonProperty("isString")]
		public bool IsString { get; set; }
		
		[JsonProperty("sortOrder")]
		public int SortOrder { get; set; }

		[JsonProperty("fkDockId")]
		public long FkDockId { get; set; }

		[JsonProperty("id")]
		public long Id { get; set; }
	}
}