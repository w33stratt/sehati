using Newtonsoft.Json;
using System;

namespace Model.Camunda
{
	public class TaskFollowUpDate
    {
        [JsonProperty("from")]
        public DateTime From { get; set; }

        [JsonProperty("to")]
        public DateTime To { get; set; }
    }

}
