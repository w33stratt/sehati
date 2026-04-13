using Model.Whatsapp;
using System.Threading.Tasks;

namespace ServiceExternal.Services
{
    public interface IWhatsappService
    {
        Task<bool> SendMessageAsync(SendWhatsappMessageRequestDto model);
    }
}
