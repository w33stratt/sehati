using MicrovacWebCore.Helpers;
using Newtonsoft.Json;

namespace Model.Dto
{
    public class VerifyDocumentSignerInfoDto
    {
        public string IssuerDn { get; set; }
        public string SignerName { get; set; }
        public string SignerCertificateValidity { get; set; }
        public string SignerDn { get; set; }
        public bool? CertificateUserCertified { get; set; }
    }
}
