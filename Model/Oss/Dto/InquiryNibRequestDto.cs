using MicrovacWebCore.Helpers;
using Newtonsoft.Json;

namespace Model.Oss.Dto
{
    [NotGenerated]
    public class InquiryNibRequestDto
    {
        [JsonProperty("INQUERYNIB")]
        public InquiryNibRequestDataDto Data { get; set; }
    }

    [NotGenerated]
    public class InquiryNibRequestDataDto
    {
        [JsonProperty("nib", NullValueHandling = NullValueHandling.Ignore)]
        public string Nib { get; set; }

        [JsonProperty("oss_id", NullValueHandling = NullValueHandling.Ignore)]
        public string OssId { get; set; }

        [JsonProperty("npwp", NullValueHandling = NullValueHandling.Ignore)]
        public string Npwp { get; set; }
    }
}
