using MicrovacWebCore.Helpers;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;

namespace Model.Oss.Dto
{
    [NotGenerated]
    public class SendLicenseRequestDto
    {
        [JsonProperty("IZINFINAL")]
        public SendLicenseRequestDataDto Data { get; set; }
    }

    [NotGenerated]
    public class SendLicenseRequestDataDto
    {
        [JsonProperty("nib")]
        public string Nib { get; set; }

        [JsonProperty("id_produk")]
        public string ProductId { get; set; }

        [JsonProperty("id_proyek")]
        public string ProjectId { get; set; }

        [JsonProperty("oss_id")]
        public string OssId { get; set; }

        [JsonProperty("id_izin")]
        public string LicenseId { get; set; }

        [JsonProperty("kd_izin")]
        public string LicenseCode { get; set; }

        [JsonProperty("kd_daerah")]
        public string RegionId { get; set; }

        [JsonProperty("kewenangan")]
        public string Authority { get; set; }

        [JsonProperty("nomor_izin")]
        public string LicenseNumber { get; set; }

        [JsonProperty("tgl_terbit_izin")]
        [JsonConverter(typeof(DateFormatConverter), "yyyy-MM-dd")]
        public DateTime? LicenseDate { get; set; }

        [JsonProperty("tgl_berlaku_izin")]
        [JsonConverter(typeof(DateFormatConverter), "yyyy-MM-dd")]
        public DateTime? LicenseExpiredDate { get; set; }

        [JsonProperty("nama_ttd")]
        public string SignerName { get; set; }

        [JsonProperty("nip_ttd")]
        public string SignerNip { get; set; }

        [JsonProperty("jabatan_ttd")]
        public string SignerPosition { get; set; }

        [JsonProperty("status_izin")]
        public string LicenseStatus { get; set; }

        [JsonProperty("file_izin")]
        public string LicenseFileUrl { get; set; }

        [JsonProperty("keterangan")]
        public string Description { get; set; }

        [JsonProperty("file_lampiran")]
        public string AttachmentFileUrl { get; set; }

        [JsonProperty("nomenklatur_nomor_izin")]
        public string LicenseNumberNomenclature { get; set; }

        [JsonProperty("bln_berlaku_izin", NullValueHandling = NullValueHandling.Ignore)]
        public int? LicenseMonthDuration { get; set; }

        [JsonProperty("thn_berlaku_izin", NullValueHandling = NullValueHandling.Ignore)]
        public int? LicenseYearDuration { get; set; }

        [JsonProperty("jenis_perizinan", NullValueHandling = NullValueHandling.Ignore)]
        public string LicenseType { get; set; }

        [JsonProperty("data_pnbp")]
        public List<object> PnbpData { get; set; } = [];
    }
}
