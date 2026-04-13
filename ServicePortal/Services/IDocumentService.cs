using Model.Dto;
using System.IO;
using System.Threading.Tasks;

namespace ServicePortal.Services
{
    public interface IDocumentService
    { 
        Task<VerifyDocumentResponseDto> VerifyAsync(VerifyDocumentRequestDto model);
    }
}
