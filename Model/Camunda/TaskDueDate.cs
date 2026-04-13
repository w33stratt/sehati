using Newtonsoft.Json;
using System;

namespace Model.Camunda
{
	public class TaskDueDate
    {
        [JsonProperty("from")]
        public DateTime From { get; set; }

        [JsonProperty("to")]
        public DateTime To { get; set; }
    }

}
