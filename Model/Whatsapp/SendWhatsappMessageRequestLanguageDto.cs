using Newtonsoft.Json;

namespace Model.Whatsapp
{
    public class SendWhatsappMessageRequestLanguageDto
    {
        [JsonProperty("code")]
        public string Code { get; set; }
    }


}
