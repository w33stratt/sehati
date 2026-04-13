using System.Collections.Generic;
using MicrovacWebCore.Helpers;
using Newtonsoft.Json;

namespace Model.Dto
{
    public class VerifyDocumentResponseDto
    {
        public string Name { get; set; }
        public int? TotalSignature { get; set; }
        public string Notes { get; set; }
        public VerifyDocumentDetailDto[] Details { get; set; }
        public string Summary { get; set; }
    }
}
