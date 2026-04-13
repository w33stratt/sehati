using Newtonsoft.Json;

namespace Model.Simponi
{
    public class KemenhubSimponiPaymentRequestDetailDto
    {
        [JsonProperty("NamaWajibBayar")]
        public string NamaWajibBayar { get; set; }

        [JsonProperty("KodeTarifSimponi")]
        public string KodeTarifSimponi { get; set; }

        [JsonProperty("KodePPSimponi")]
        public string KodePPSimponi { get; set; }

        [JsonProperty("KodeAkun")]
        public string KodeAkun { get; set; }

        [JsonProperty("TarifPNBP")]
        public decimal TarifPNBP { get; set; }

        [JsonProperty("Volume")]
        public long Volume { get; set; }

        [JsonProperty("Satuan")]
        public string Satuan { get; set; }

        [JsonProperty("TotalTarifPerRecord")]
        public long TotalTarifPerRecord { get; set; }
    }
}
