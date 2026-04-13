using Newtonsoft.Json;
using System;

namespace Model.Report
{
	public class ReportAuditorDto
	{
		[JsonProperty("employee")]
		public ReportEmployeeDto Employee { get; set; }

		[JsonProperty("isPortAuthority")]
		public bool IsPortAuthority { get; set; }
	}
}