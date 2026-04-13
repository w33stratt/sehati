using MicrovacWebCore.Helpers;
using Newtonsoft.Json;

namespace Model.Dto
{
    public class VerifyDocumentDetailDto
    {
        public VerifyDocumentTsaInfoDto TsaInfo { get; set; }
        public string SignatureField { get; set; }
        public VerifyDocumentSignerInfoDto SignerInfo { get; set; }
        public VerifyDocumentSignatureDocumentDto SignatureDocument { get; set; }
    }
}
