using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Simponi
{
    public class KemenhubSimponiBillingStatusResponseDto
    {
        [JsonProperty("requestData")]
        public KemenhubSimponiBillingStatusRequestDataDto RequestData { get; set; }

        [JsonProperty("responseCode")]
        public string ResponseCode { get; set; }

        [JsonProperty("responseMessage")]
        public string ResponseMessage { get; set; }

        [JsonProperty("responseData")]
        public KemenhubSimponiBillingStatusResponseDataDto ResponseData { get; set; }
    }
}
