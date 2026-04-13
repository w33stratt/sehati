using MicrovacWebCore.Helpers;
using Newtonsoft.Json;

namespace Model.Oss.Dto
{
    [NotGenerated]
    public class SendLicenseStatusResponseDto
    {
        [JsonProperty("responreceiveLicenseStatus")]
        public SendLicenseStatusResponseDataDto Data { get; set; }
    }

    [NotGenerated]
    public class SendLicenseStatusResponseDataDto
    {
        [JsonProperty("kode")]
        public string Code { get; set; }

        [JsonProperty("keterangan")]
        public string Message { get; set; }
    }
}
