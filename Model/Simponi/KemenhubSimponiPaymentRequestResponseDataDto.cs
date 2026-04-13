using Newtonsoft.Json;

namespace Model.Simponi
{
	public class KemenhubSimponiPaymentRequestResponseDataDto
    {
        [JsonProperty("simponiTrxId")]
        public string SimponiTrxId { get; set; }

        [JsonProperty("kodeBillingSimponi")]
        public string KodeBillingSimponi { get; set; }

        [JsonProperty("date")]
        public string Date { get; set; }

        [JsonProperty("expiredDate")]
        public string ExpiredDate { get; set; }

        [JsonProperty("noInvoice")]
        public string NoInvoice { get; set; }
    }
}
