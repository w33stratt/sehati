using Model.Simponi;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Interfaces
{
    public interface ISimponiService
    {
        Task<KemenhubSimponiPaymentRequestResponseDto> GenerateBillingAsync(KemenhubSimponiPaymentRequestDto model);

        Task<KemenhubSimponiBillingStatusResponseDto> GetBillingStatusAsync(KemenhubSimponiBillingStatusRequestDto model);
    }
}
