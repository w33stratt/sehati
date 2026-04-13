using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Camunda
{
	public class VariableInputDto
	{
		[JsonProperty("name")]
		public string Name { get; set; }

		[JsonProperty("value")]
		public string Value { get; set; }
	}

	public class TaskCompleteRequestDto
	{
		[JsonProperty("variables")]
		public List<VariableInputDto> Variables { get; set; } = [];
	}

	public class ZeebeTaskCompleteRequestDto
	{
		[JsonProperty("variables")]
		public Dictionary<string, object> Variables { get; set; }
	}

}
