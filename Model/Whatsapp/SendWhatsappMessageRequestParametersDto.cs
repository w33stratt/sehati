using Newtonsoft.Json;
using System.Collections.Generic;

namespace Model.Whatsapp
{
    public class SendWhatsappMessageRequestParametersDto
    {
        [JsonProperty("body")]
        public List<SendWhatsappMessageRequestParametersBodyDto> Body { get; set; }
    }


}
