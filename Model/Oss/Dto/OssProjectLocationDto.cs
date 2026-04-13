using MicrovacWebCore.Helpers;
using Newtonsoft.Json;

namespace Model.Oss.Dto
{
    [NotGenerated]
    public class OssProjectLocationDto
    {
        [JsonProperty("id_proyek_lokasi")]
        public string Id { get; set; }

        [JsonProperty("proyek_daerah_id")]
        public string RegionId { get; set; }

        [JsonProperty("alamat_usaha")]
        public string Address { get; set; }
    }
}
