using System.Threading.Tasks;

namespace ServicePortal.Services
{
    public interface ICaptchaService
    {
        Task<bool> IsValid(string token);
    }
}
