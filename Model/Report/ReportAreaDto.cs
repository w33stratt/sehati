using Newtonsoft.Json;
using System.Collections.Generic;

namespace Model.Report
{
	public class ReportAreaDto
    {
        [JsonProperty("description")]
        public string Description { get; set; }

        [JsonProperty("coordinates")]
        public List<ReportCoordinateDto> Coordinates { get; set; }
    }
}
