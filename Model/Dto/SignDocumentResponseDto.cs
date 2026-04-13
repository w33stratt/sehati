using Newtonsoft.Json;

namespace Model.Dto
{
    public class SignDocumentResponseDto
    {
        [JsonProperty("base64_signed_file")]
        public string Base64File { get; set; }

        [JsonProperty("id_dokumen")]
        public string DocumentId { get; set; }

        [JsonProperty("message")]
        public string Message { get; set; }

        [JsonProperty("signing_time")]
        public string SigningTime { get; set; }

        [JsonProperty("error")]
        public string Error { get; set; }

        [JsonProperty("status_code")]
        public int StatusCode { get; set; }
    }
}
