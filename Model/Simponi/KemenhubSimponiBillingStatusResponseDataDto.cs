using Newtonsoft.Json;

namespace Model.Simponi
{
	public class KemenhubSimponiBillingStatusResponseDataDto
    {
        [JsonProperty("simponiTrxId")]
        public string SimponiTrxId { get; set; }

        [JsonProperty("ntb")]
        public string Ntb { get; set; }

        [JsonProperty("ntpn")]
        public string Ntpn { get; set; }

        [JsonProperty("trxDate")]
        public string TrxDate { get; set; }

        [JsonProperty("bankPersepsi")]
        public string BankPersepsi { get; set; }

        [JsonProperty("channelPembayaran")]
        public string ChannelPembayaran { get; set; }

		[JsonProperty("tanggalBuku")]
		public string TanggalBuku { get; set; }
	}
}
