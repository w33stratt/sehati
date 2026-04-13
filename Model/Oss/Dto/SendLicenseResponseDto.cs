using MicrovacWebCore.Helpers;
using Newtonsoft.Json;

namespace Model.Oss.Dto
{
    [NotGenerated]
    public class SendLicenseResponseDto
    {
        [JsonProperty("responreceiveLicense")]
        public SendLicenseResponseDataDto Data { get; set; }
    }

    [NotGenerated]
    public class SendLicenseResponseDataDto
    {
        [JsonProperty("kode")]
        public int Code { get; set; }

        [JsonProperty("keterangan")]
        public string Description { get; set; }

        [JsonProperty("nomor_izin")]
        public string LicenseNumber { get; set; }

        [JsonProperty("jenis_perizinan")]
        public string LicenseType { get; set; }

        [JsonProperty("file_lampiran")]
        public string AttachmentFileUrl { get; set; }
    }


}
