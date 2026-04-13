using Newtonsoft.Json;
using System.Collections.Generic;

namespace Model.Report
{
	public class ReportDockDto
	{
		[JsonProperty("name")]
		public string Name { get; set; }

		[JsonProperty("description")]
		public string Description { get; set; }

		[JsonProperty("type")]
		public ReportDockTypeDto Type { get; set; }

		[JsonProperty("fkTypeId")]
		public long FkTypeId { get; set; }

		[JsonProperty("dockCoordinates")]
		public List<ReportCoordinateDto> DockCoordinates { get; set; }

		[JsonProperty("infos")]
		public List<ReportDockInfoDto> Infos { get; set; }

		[JsonProperty("id")]
		public long Id { get; set; }
	}
}