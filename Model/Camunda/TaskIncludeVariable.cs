using Newtonsoft.Json;

namespace Model.Camunda
{
	public class TaskIncludeVariable
    {
		[JsonProperty("name")]
		public string Name { get; set; }

		[JsonProperty("alwaysReturnFullValue")]
		public bool AlwaysReturnFullValue { get; set; }
	}

}
