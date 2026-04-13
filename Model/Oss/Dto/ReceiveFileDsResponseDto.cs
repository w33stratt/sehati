using MicrovacWebCore.Helpers;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Oss.Dto
{
    [NotGenerated]
    public class ReceiveFileDsResponseDto
    {
        [JsonProperty("responreceiveFileDS")]
        public ReceiveFileDsResponseDataDto Data { get; set; }
    }

    [NotGenerated]
    public class ReceiveFileDsResponseDataDto
    {
        [JsonProperty("status")]
        public int Status { get; set; } // 1: TRUE, 2: FALSE

        [JsonProperty("keterangan")]
        public string Description { get; set; }
    }
}
