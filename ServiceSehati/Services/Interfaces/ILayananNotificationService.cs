using Model.Notification.Dto;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Interfaces
{
    public interface ILayananNotificationService
    {
        Task SendEventAsync(NotificationDto notification);
        Task SendTaskAsync(NotificationDto notification);
        Task SendInvoiceAsync(NotificationDto notification);
        Task SendDownloadAsync(NotificationDto notification);        
        Task SendCurrentStatusAsync(NotificationDto notification);
    }
}
