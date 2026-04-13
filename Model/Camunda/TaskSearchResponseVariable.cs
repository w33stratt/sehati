using Newtonsoft.Json;

namespace Model.Camunda
{
	public class TaskSearchResponseVariable
	{
        [JsonProperty("name")]
        public string Name { get; set; }

        [JsonProperty("value")]
        public string Value { get; set; }
    }
}
