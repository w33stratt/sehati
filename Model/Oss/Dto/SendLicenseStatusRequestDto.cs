using MicrovacWebCore.Helpers;
using Newtonsoft.Json;
using System;

namespace Model.Oss.Dto
{
    [NotGenerated]
    public class SendLicenseStatusRequestDto
    {
        [JsonProperty("IZINSTATUS")]
        public SendLicenseStatusRequestDataDto Data { get; set; }
    }

    [NotGenerated]
    public class SendLicenseStatusRequestDataDto
    {
        [JsonProperty("nib")]
        public string Nib { get; set; }

        [JsonProperty("oss_id")]
        public string OssId { get; set; }

        [JsonProperty("id_produk")]
        public string ProductId { get; set; }

        [JsonProperty("id_proyek")]
        public string ProjectId { get; set; }

        [JsonProperty("id_izin")]
        public string LicenseId { get; set; }

        [JsonProperty("kd_izin")]
        public string LicenseCode { get; set; }

        [JsonProperty("kd_instansi")]
        public string InstanceCode { get; set; }

        [JsonProperty("kd_status")]
        public string StatusCode { get; set; }

        // YYYY-MM-DD HH:II:SS
        [JsonProperty("tgl_status")]
        public string StatusDate { get; set; }

        [JsonProperty("nip_status")]
        public string StatusNip { get; set; }

        [JsonProperty("nama_status")]
        public string StatusName { get; set; }

        [JsonProperty("keterangan")]
        public string Description { get; set; }

        [JsonProperty("data_pnbp")]
        public PnbpDataDto PnbpData { get; set; } = new PnbpDataDto();
    }

    public class PnbpDataDto
    {
        [JsonProperty("kd_akun")]
        public string AccountCode { get; set; }

        [JsonProperty("kd_penerimaan")]
        public string IncomeCode { get; set; }

        [JsonProperty("kd_billing")]
        public string BillingCode { get; set; }

        [JsonProperty("tgl_billing")]
        public DateTime? BillingDate { get; set; }

        [JsonProperty("tgl_expire")]
        public DateTime? ExpireDate { get; set; }

        [JsonProperty("nominal")]
        public decimal? Nominal { get; set; }

        [JsonProperty("url_dokumen")]
        public string DocumentUrl { get; set; }
    }
}
