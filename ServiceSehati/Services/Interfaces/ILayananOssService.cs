using MicrovacWebCore;
using Model;
using Model.Layanan;
using Model.Oss.Dto;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Interfaces;

public interface ILayananOssService<TModel>
    where TModel : class, IModel<long>, ILayananOss, new()
{
    public Task<SendLicenseResponseDto> SendLicenseAsync(TModel model, string nib, Employee signer, string fileUrl, bool isGetNumber);
    public Task<SendLicenseStatusResponseDto> SendLicenseStatusAsync(TModel model, string nib, string nip, string name, string ossLicenseStatus);
    public Task<ReceiveNibResponseDto> ReceiveNibAsync(ReceiveNibRequestDto model);
}