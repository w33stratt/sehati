using MicrovacWebCore.Helpers;
using Newtonsoft.Json;

namespace Model.Oss.Dto
{
    [NotGenerated]
    public class ReceiveNibResponseDto
    {
        [JsonProperty("responreceiveNIB")]
        public ReceiveNibResponseDataDto Data { get; set; }
    }

    [NotGenerated]
    public class ReceiveNibResponseDataDto
    {
        [JsonProperty("status")]
        public int Status { get; set; } // 1: TRUE, 2: FALSE

        [JsonProperty("keterangan")]
        public string Description { get; set; }
    }
}
