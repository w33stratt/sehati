using Model.Oss.Dto;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Interfaces
{
    public interface IOssService
    {
        Task<KemenhubOssResponseDto<InquiryNibCompactResponseDto>> InquiryNibAsync(string nib);
        Task<KemenhubOssResponseDto<InquiryNibCompactResponseDto>> InquiryNibAsync(InquiryNibRequestDto model);
        Task<KemenhubOssResponseDto<InquiryNibLegalResponseDto>> InquiryNibLegalAsync(string nib);
        Task<KemenhubOssResponseDto<InquiryNibLegalResponseDto>> InquiryNibLegalAsync(InquiryNibRequestDto model);
        Task<ReceiveNibResponseDto> ReceiveNibAsync(ReceiveNibRequestDto model);
        Task<SendLicenseStatusResponseDto> SendLicenseStatusAsync(SendLicenseStatusRequestDto model);
        Task<SendLicenseResponseDto> SendLicenseAsync(SendLicenseRequestDto model);
    }
}
