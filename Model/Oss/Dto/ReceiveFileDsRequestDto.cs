using MicrovacWebCore.Helpers;
using Newtonsoft.Json;

namespace Model.Oss.Dto
{
    [NotGenerated]
    public class ReceiveFileDsRequestDto
    {
        [JsonProperty("id_izin")]
        public string LicenseId { get; set; }

        [JsonProperty("nib")]
        public string Nib { get; set; }

        [JsonProperty("file_izin")]
        public string LicenseFileUrl { get; set; }
    }
}
