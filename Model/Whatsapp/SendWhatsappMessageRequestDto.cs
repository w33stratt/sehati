using Newtonsoft.Json;
using System;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Whatsapp
{
    public class SendWhatsappMessageRequestDto
    {
        [JsonProperty("to_number")]
        public string ToNumber { get; set; }

        [JsonProperty("to_name")]
        public string ToName { get; set; }

        [JsonProperty("message_template_id")]
        public string MessageTemplateId { get; set; }

        [JsonProperty("channel_integration_id")]
        public string ChannelIntegrationId { get; set; }

        [JsonProperty("language")]
        public SendWhatsappMessageRequestLanguageDto Language { get; set; }

        [JsonProperty("parameters")]
        public SendWhatsappMessageRequestParametersDto Parameters { get; set; }
    }
}
