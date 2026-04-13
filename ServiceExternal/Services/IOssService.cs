using Model.Oss.Dto;
using System.Threading.Tasks;

namespace ServiceExternal.Services
{
    public interface IOssService
    {
        Task<string> InquiryNibRawAsync(string nib);
        Task<string> InquiryNibRawAsync(InquiryNibRequestDto model);
        Task<KemenhubOssResponseDto<InquiryNibCompactResponseDto>> InquiryNibAsync(string nib);        
        Task<KemenhubOssResponseDto<InquiryNibCompactResponseDto>> InquiryNibAsync(InquiryNibRequestDto model);
        Task<KemenhubOssResponseDto<InquiryNibLegalResponseDto>> InquiryNibLegalAsync(string nib);
        Task<KemenhubOssResponseDto<InquiryNibLegalResponseDto>> InquiryNibLegalAsync(InquiryNibRequestDto model);
        Task<SendLicenseStatusResponseDto> SendLicenseStatusAsync(SendLicenseStatusRequestDto model);
        Task<SendLicenseResponseDto> SendLicenseAsync(SendLicenseRequestDto model);        
    }
}
