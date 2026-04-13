using Newtonsoft.Json;
using System.Collections.Generic;

namespace Model.Camunda
{
	public class TaskSearchResponseCompactDto
	{
		[JsonProperty("id")]
		public string Id { get; set; }

		[JsonProperty("name")]
		public string Name { get; set; }

		[JsonProperty("taskDefinitionId")]
		public string TaskDefinitionId { get; set; }

		[JsonProperty("processName")]
		public string ProcessName { get; set; }

		[JsonProperty("creationDate")]
		public string CreationDate { get; set; }

		[JsonProperty("completionDate")]
		public string CompletionDate { get; set; }

		[JsonProperty("assignee")]
		public string Assignee { get; set; }

        [JsonProperty("sortValues")]
        public List<string> SortValues { get; set; }

        [JsonProperty("variables")]
		public List<TaskSearchResponseVariable> Variables { get; set; }
	}
}
