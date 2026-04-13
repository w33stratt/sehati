using Microsoft.AspNetCore.Authentication;
using System.Collections.Generic;

namespace MicrovacWebCore.Security
{  
    public class ApiKeyAuthenticationOptions : AuthenticationSchemeOptions
    {
        public string ApiKey { get; set; }
        public List<ApiKeyIdentity> ApiKeyIdentities { get; set; } = [];
    }

    public class ApiKeyIdentity
    {
        public string ApiKey { get; set; }
        public List<List<string>> Claims { get; set; }
    }

}
