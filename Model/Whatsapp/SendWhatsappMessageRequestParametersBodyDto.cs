using Newtonsoft.Json;

namespace Model.Whatsapp
{
    public class SendWhatsappMessageRequestParametersBodyDto
    {
        [JsonProperty("key")]
        public string Key { get; set; }

        [JsonProperty("value")]
        public string Value { get; set; }

        [JsonProperty("value_text")]
        public string ValueText { get; set; }
    }


}
