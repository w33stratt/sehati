using MicrovacWebCore.Helpers;
using Newtonsoft.Json;

namespace Model.Oss.Dto
{
    [NotGenerated]
    public class KemenhubOssResponseDto<T>
    {
        [JsonProperty("status")]
        public bool Status { get; set; }

        [JsonProperty("rc")]
        public int Code { get; set; }

        [JsonProperty("message")]
        public string Message { get; set; }

        [JsonProperty("data")]
        public T Data { get; set; }
    }
}
