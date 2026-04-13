using Newtonsoft.Json;

namespace Model.Report
{
	public class ReportKerukEquipmentDto
    {
        [JsonProperty("name")]
        public string Name { get; set; }

        [JsonProperty("type")]
        public string Type { get; set; }

        [JsonProperty("capacity")]
        public string Capacity { get; set; }

        [JsonProperty("amount")]
        public string Amount { get; set; }

        [JsonProperty("flag")]
        public string Flag { get; set; }

    }
}
