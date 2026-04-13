using Microsoft.AspNetCore.Http;

namespace Model.Dto
{
    public class SignDocumentRequestDto
    {
        public IFormFile File { get; set; }
        public string Path { get; set; }
        public string Nik { get; set; }
        public string Passphrase { get; set; }
    }
}
