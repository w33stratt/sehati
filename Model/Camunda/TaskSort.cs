using Newtonsoft.Json;

namespace Model.Camunda
{
	public class TaskSort
    {
        [JsonProperty("field")]
        public string Field { get; set; }

        [JsonProperty("order")]
        public string Order { get; set; }
    }

}
