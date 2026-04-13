using Model.Whatsapp;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Interfaces
{
    public interface IWhatsappService
    {
        Task<bool> SendMessageAsync(SendWhatsappMessageRequestDto model);
    }
}
