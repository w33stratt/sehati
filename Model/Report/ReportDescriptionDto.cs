using Newtonsoft.Json;
using System.Collections.Generic;

namespace Model.Report
{
	public class ReportDescriptionDto
    {
        public string Description { get; set; }
        public List<ReportDescriptionDto> OtherDescriptions { get; set; }
    }
}
