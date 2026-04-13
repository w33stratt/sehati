using Newtonsoft.Json;
using System.Collections.Generic;

namespace Model.Report
{
	public class ReportLocationCoordinateDto
    {
		[JsonProperty("description")]
		public string Description { get; set; }

		[JsonProperty("areas")]
		public List<ReportAreaDto> Areas { get; set; }
	}
}
