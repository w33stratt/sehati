using MicrovacWebCore.Helpers;
using Newtonsoft.Json;
using System;

namespace Model.Oss.Dto
{
    [NotGenerated]
    public class InquiryNibCompactResponseDto
    {
        [JsonProperty("oss_id")]
        public string OssId { get; set; }

        [JsonProperty("nib")]
        public string Nib { get; set; }

        [JsonProperty("tgl_terbit_nib")]
        [JsonConverter(typeof(DateFormatConverter), "yyyy-MM-dd")]
        public DateTime NibDate { get; set; }

        [JsonProperty("status_nib")]
        public NibStatus NibStatus { get; set; }

        [JsonProperty("jenis_perseroan")]
        public BusinessType BusinessType { get; set; }

        [JsonProperty("nama_perseroan")]
        public string Name { get; set; }

        [JsonProperty("npwp_perseroan")]
        public string Npwp { get; set; }

        [JsonProperty("email_perusahaan")]
        public string Email { get; set; }

        [JsonProperty("nomor_telpon_perseroan")]
        public string PhoneNumber { get; set; }

        [JsonProperty("alamat_perseroan")]
        public string Address { get; set; }

        [JsonProperty("perseroan_daerah_id")]
        public string RegionId { get; set; }
    }
}
