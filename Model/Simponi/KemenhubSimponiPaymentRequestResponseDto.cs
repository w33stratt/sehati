using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Simponi
{
	public class KemenhubSimponiPaymentRequestResponseDto
    {
        [JsonProperty("code")]
        public string Code { get; set; }

        [JsonProperty("message")]
        public string Message { get; set; }

        [JsonProperty("simponiData")]
        public KemenhubSimponiPaymentRequestResponseDataDto SimponiData { get; set; }
    }
}
