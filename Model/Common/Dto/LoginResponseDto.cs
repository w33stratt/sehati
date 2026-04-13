using Newtonsoft.Json;
using System;

namespace Model.Common.Dto
{
    public class LoginResponseDataDto
    {
        [JsonProperty("requestAt")]
        public DateTime RequestAt { get; set;  }

        [JsonProperty("expiresIn")]
        public long ExpiresIn { get; set; }

        [JsonProperty("tokenType")]
        public string TokenType { get; set; }

        [JsonProperty("accessToken")]
        public string AccessToken { get; set; } 
    }

    public class LoginResponseDto
    {
        [JsonProperty("message")]
        public string Message { get; set; }

        [JsonProperty("data")]
        public LoginResponseDataDto Data { get; set; }
    }
}
