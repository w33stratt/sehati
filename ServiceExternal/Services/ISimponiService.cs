using Model.Simponi;
using System.Threading.Tasks;

namespace ServiceSehati.Services
{
    public interface ISimponiService
    {
        Task<KemenhubSimponiPaymentRequestResponseDto> GenerateBillingAsync(KemenhubSimponiPaymentRequestDto model);
        Task<KemenhubSimponiBillingStatusResponseDto> GetBillingStatusAsync(KemenhubSimponiBillingStatusRequestDto model);
    }
}
