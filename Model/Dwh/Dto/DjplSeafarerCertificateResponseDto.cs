using System.Collections.Generic;
using Newtonsoft.Json;

namespace Model.Dwh.Dto
{
    public class DjplSeafarerCertificateResponseDto
    {
        [JsonProperty("rc")]
        public int Code { get; set; }

        [JsonProperty("message")]
        public string Message { get; set; }

        [JsonProperty("data")]
        public DjplSeafarerCertificateResponseDataDto Data { get; set; }
    }

    public class DjplSeafarerCertificateResponseDataDto
    {
        [JsonProperty("NAMA")]
        public string Name { get; set; }

        [JsonProperty("TEMPAT_LAHIR")]
        public string BirthPlace { get; set; }

        [JsonProperty("TANGGAL_LAHIR")]
        public string BirthDate { get; set; }

        [JsonProperty("FOTO")]
        public string PhotoUrl { get; set; }

        [JsonProperty("JENIS_KELAMIN")]
        public string Gender { get; set; }

        [JsonProperty("SEAFARER")]
        public string Code { get; set; }

        [JsonProperty("WARGA_NEGARA")]
        public string Nationality { get; set; }

        [JsonProperty("SUSPEND")]
        public bool IsSuspended { get; set; }

        [JsonProperty("BLACKLIST")]
        public bool IsBlacklist { get; set; }

        [JsonProperty("SERTIFIKAT")]
        public List<DjplSeafarerCertificateResponseCertificateDto> Certificates { get; set; }
    }

 

    public class DjplSeafarerCertificateResponseCertificateDto
    {
        [JsonProperty("CERTIFICATE_NAME")]
        public string Name { get; set; }

        [JsonProperty("CERTIFICATE_NO")]
        public string Number { get; set; }

        [JsonProperty("ISSUER")]
        public string Issuer { get; set; }

        [JsonProperty("DATE_ISSUED")]
        public string IssuedDate { get; set; }

        [JsonProperty("PLACE_ISSUED")]
        public string IssuedPlace { get; set; }

        [JsonProperty("EXPIRY_DATE")]
        public string ExpiredDate { get; set; }        
    }
}
