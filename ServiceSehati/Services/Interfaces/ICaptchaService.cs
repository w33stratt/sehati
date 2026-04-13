using System.Threading.Tasks;

namespace ServiceSehati.Services.Interfaces
{
    public interface ICaptchaService
    {
        Task<bool> IsValid(string token);
    }
}
