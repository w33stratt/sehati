using Model.Simponi;
using System.Threading.Tasks;

namespace ServiceJob.Services
{
    public interface IExternalService
    {
        // Simponi interfaces
        Task<KemenhubSimponiBillingStatusResponseDto> GetBillingStatusAsync(KemenhubSimponiBillingStatusRequestDto model);
    }
}
