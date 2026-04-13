using Microsoft.AspNetCore.Http;

namespace Model.Dto
{
    public class VerifyDocumentRequestDto
    {
        public IFormFile File { get; set; }
        public string FileName { get; set; }
    }
}
