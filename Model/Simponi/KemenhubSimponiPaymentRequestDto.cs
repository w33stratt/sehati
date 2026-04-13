using Newtonsoft.Json;
using System.Collections.Generic;

namespace Model.Simponi
{
    public class KemenhubSimponiPaymentRequestDto
    {
        [JsonProperty("DateSent")]
        public string DateSent { get; set; }

        [JsonProperty("ExpiredDate")]
        public string ExpiredDate { get; set; }

        [JsonProperty("KodeEselon")]
        public string KodeEselon1 { get; set; }

        [JsonProperty("KodeSatker")]
        public string KodeSatker { get; set; }

		[JsonProperty("KodeKL")]
		public string KodeKL { get; set; }

		[JsonProperty("JenisPNBP")]
        public string JenisPNBP { get; set; }

        [JsonProperty("KodeMataUang")]
        public string KodeMataUang { get; set; }

        [JsonProperty("TotalNominalBilling")]
        public long TotalNominalBilling { get; set; }

        [JsonProperty("NamaWajibBayar")]
        public string NamaWajibBayar { get; set; }

		[JsonProperty("NpwpWajibBayar")]
		public string NpwpWajibBayar { get; set; }

		[JsonProperty("NikWajibBayar")]
		public string NikWajibBayar { get; set; }
		
        public string NoInvoice { get; set; }
		
        [JsonProperty("PaymentDetail")]
        public List<KemenhubSimponiPaymentRequestDetailDto> PaymentDetails { get; set; } = new();
    }
}
