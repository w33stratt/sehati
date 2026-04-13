using Newtonsoft.Json;

namespace Model.Report
{
	public class ReportCoordinateDto
	{
		[JsonProperty("latitudeDegree")]
		public decimal LatitudeDegree { get; set; }

		[JsonProperty("latitudeMinute")]
		public decimal LatitudeMinute { get; set; }

		[JsonProperty("latitudeSecond")]
		public decimal LatitudeSecond { get; set; }

		[JsonProperty("longitudeDegree")]
		public decimal LongitudeDegree { get; set; }

		[JsonProperty("longitudeMinute")]
		public decimal LongitudeMinute { get; set; }

		[JsonProperty("longitudeSecond")]
		public decimal LongitudeSecond { get; set; }

		[JsonProperty("id")]
		public long Id { get; set; }
	}
}
