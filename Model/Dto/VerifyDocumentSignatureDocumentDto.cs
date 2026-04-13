using MicrovacWebCore.Helpers;
using Newtonsoft.Json;

namespace Model.Dto
{
    public class VerifyDocumentSignatureDocumentDto
    {
        public bool? SignedUsingTsa { get; set; }
        public object Reason { get; set; }
        public bool? DocumentIntegrity { get; set; }
        public object SignatureValue { get; set; }
        public string SignedIn { get; set; }
        public object Location { get; set; }
        public object HashValue { get; set; }
    }
}
