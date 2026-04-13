using MicrovacWebCore.Helpers;
using Newtonsoft.Json;

namespace Model.Dto
{
    public class VerifyDocumentTsaInfoDto
    {
        public string Name { get; set; }
        public object CertificateValidity { get; set; }
    }
}
