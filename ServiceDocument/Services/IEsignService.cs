using Model.Dto;
using System.IO;
using System.Threading.Tasks;

namespace ServiceDocument.Services
{
    public interface IEsignService
    {
        Task<SignDocumentResponseDto> SignAsync(Stream document, string filePath, string nik, string passphrase);
        
        Task<VerifyDocumentResponseDto> VerifyAsync(Stream document, string fileName);
    }
}
