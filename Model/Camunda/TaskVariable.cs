using Newtonsoft.Json;

namespace Model.Camunda
{
	public class TaskVariable
    {
        [JsonProperty("name")]
        public string Name { get; set; }

        [JsonProperty("value")]
        public string Value { get; set; }

        [JsonProperty("operator")]
        public string Operator { get; set; }
    }

}
