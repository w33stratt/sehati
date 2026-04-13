using Newtonsoft.Json;

namespace Model.Simponi
{
	public class KemenhubSimponiBillingStatusRequestDataDto
    {
        [JsonProperty("appsId")]
        public string AppsId { get; set; }

        [JsonProperty("invoiceNo")]
        public string InvoiceNo { get; set; }

        [JsonProperty("routeId")]
        public string RouteId { get; set; }

        [JsonProperty("trxId")]
        public string TrxId { get; set; }

        [JsonProperty("userId")]
        public object UserId { get; set; }

        [JsonProperty("password")]
        public object Password { get; set; }

        [JsonProperty("kodeBillingSimponi")]
        public string KodeBillingSimponi { get; set; }

        [JsonProperty("kodeKL")]
        public string KodeKL { get; set; }

        [JsonProperty("kodeEselon1")]
        public string KodeEselon1 { get; set; }

        [JsonProperty("kodeSatker")]
        public string KodeSatker { get; set; }
    }
}
