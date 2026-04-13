using Newtonsoft.Json;
using System.Collections.Generic;

namespace Model.Camunda
{
	public class TaskSearchRequestDto
    {
        [JsonProperty("state", NullValueHandling = NullValueHandling.Ignore)]
        public string State { get; set; }

        [JsonProperty("assigned", NullValueHandling = NullValueHandling.Ignore)]
        public bool? Assigned { get; set; }

        [JsonProperty("assignee", NullValueHandling = NullValueHandling.Ignore)]
        public string Assignee { get; set; }

		[JsonProperty("assignees", NullValueHandling = NullValueHandling.Ignore)]
		public List<string> Assignees { get; set; }

		[JsonProperty("taskDefinitionId", NullValueHandling = NullValueHandling.Ignore)]
        public string TaskDefinitionId { get; set; }

        [JsonProperty("candidateGroup", NullValueHandling = NullValueHandling.Ignore)]
        public string CandidateGroup { get; set; }

        [JsonProperty("candidateUser", NullValueHandling = NullValueHandling.Ignore)]
        public string CandidateUser { get; set; }

        [JsonProperty("processDefinitionKey", NullValueHandling = NullValueHandling.Ignore)]
        public string ProcessDefinitionKey { get; set; }

        [JsonProperty("processInstanceKey", NullValueHandling = NullValueHandling.Ignore)]
        public string ProcessInstanceKey { get; set; }

        [JsonProperty("pageSize", NullValueHandling = NullValueHandling.Ignore)]
        public int? PageSize { get; set; }

        [JsonProperty("followUpDate", NullValueHandling = NullValueHandling.Ignore)]
        public TaskFollowUpDate FollowUpDate { get; set; }

        [JsonProperty("dueDate", NullValueHandling = NullValueHandling.Ignore)]
        public TaskDueDate DueDate { get; set; }

        [JsonProperty("taskVariables", NullValueHandling = NullValueHandling.Ignore)]
        public List<TaskVariable> TaskVariables { get; set; }

        [JsonProperty("tenantIds", NullValueHandling = NullValueHandling.Ignore)]
        public List<string> TenantIds { get; set; }

        [JsonProperty("sort", NullValueHandling = NullValueHandling.Ignore)]
        public List<TaskSort> Sort { get; set; }

        [JsonProperty("searchAfter", NullValueHandling = NullValueHandling.Ignore)]
        public List<string> SearchAfter { get; set; }

        [JsonProperty("searchAfterOrEqual", NullValueHandling = NullValueHandling.Ignore)]
        public List<string> SearchAfterOrEqual { get; set; }

        [JsonProperty("searchBefore", NullValueHandling = NullValueHandling.Ignore)]
        public List<string> SearchBefore { get; set; }

        [JsonProperty("searchBeforeOrEqual", NullValueHandling = NullValueHandling.Ignore)]
        public List<string> SearchBeforeOrEqual { get; set; }

		[JsonProperty("includeVariables", NullValueHandling = NullValueHandling.Ignore)]
		public List<TaskIncludeVariable> IncludeVariables { get; set; }
	}
}
