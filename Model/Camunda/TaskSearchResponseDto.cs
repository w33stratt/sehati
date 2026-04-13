using Newtonsoft.Json;
using System;
using System.Collections.Generic;

namespace Model.Camunda
{
	public class TaskSearchResponseDto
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

        [JsonProperty("taskState")]
        public string TaskState { get; set; }

        [JsonProperty("sortValues")]
        public List<string> SortValues { get; set; }

        [JsonProperty("isFirst")]
        public bool IsFirst { get; set; }

        [JsonProperty("formKey")]
        public string FormKey { get; set; }

        [JsonProperty("processDefinitionKey")]
        public string ProcessDefinitionKey { get; set; }

        [JsonProperty("processInstanceKey")]
        public string ProcessInstanceKey { get; set; }

        [JsonProperty("tenantId")]
        public string TenantId { get; set; }

        [JsonProperty("dueDate")]
        public DateTime? DueDate { get; set; }

        [JsonProperty("followUpDate")]
        public DateTime? FollowUpDate { get; set; }

        [JsonProperty("candidateGroups")]
        public List<string> CandidateGroups { get; set; }

        [JsonProperty("candidateUsers")]
        public List<string> CandidateUsers { get; set; }

        [JsonProperty("variables")]
        public List<TaskSearchResponseVariable> Variables { get; set; }
    }
}
