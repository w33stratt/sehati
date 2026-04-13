using MicrovacWebCore.Helpers;
using Newtonsoft.Json;
using System;
using System.Globalization;

namespace Model.Oss.Dto
{
    [NotGenerated]
    public class OssChecklistDto
    {
        [JsonProperty("id_proyek")]
        public string ProjectId { get; set; }

        [JsonProperty("id_izin")]
        public string LicenseId { get; set; }

        [JsonProperty("kd_izin")]
        public string LicenseCode { get; set; }

        [JsonProperty("no_izin")]
        public string LicenseNumber { get; set; }

        [JsonProperty("kd_daerah")]
        public string RegionId { get; set; }

        [JsonProperty("tgl_izin")]
        [JsonConverter(typeof(DateFormatConverter), "yyyy-MM-dd")]
        public DateTime? LicenseDate { get; set; }

        [JsonProperty("status_checklist")]
        public string LicenseStatus { get; set; }

        [JsonProperty("flag_perpanjangan")]
        public string ExtensionFlag { get; set; }

        [JsonIgnore]
        public DateTime LicenseIdDate
        {
            get
            {
                var dateString = LicenseId.Substring(2, 8);
                return DateTime.ParseExact(dateString, "yyyyMMdd", CultureInfo.InvariantCulture);
            }
        }
    }
}
