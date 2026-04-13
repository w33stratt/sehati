using MicrovacWebCore.Helpers;
using Newtonsoft.Json;
using System.Collections.Generic;

namespace Model.Oss.Dto
{
    [NotGenerated]
    public class OssProjectDto
    {
        [JsonProperty("id_proyek")]
        public string Id { get; set; }

        [JsonProperty("nomor_proyek")]
        public string Number { get; set; }

        [JsonProperty("uraian_usaha")]
        public string KbliDescription { get; set; }

        [JsonProperty("kbli")]
        public string Kbli { get; set; }

        [JsonProperty("sektor")]
        public string Sector { get; set; }

        [JsonProperty("data_lokasi_proyek")]
        public List<OssProjectLocationDto> Location { get; set; }
    }
}
