using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Notification;

// THIS IS MODEL FOR INBOX NOTIFICATION
public class Notification : BaseEntity<long>
{
    public string Message { get; set; } // Message template
    public string[] Payload { get; set; } // Payload for message template
    public NotificationType Type { get; set; }

    [ForeignKey(nameof(FkUserId))]
    public SehatiUser User { get; set; }
    public string FkUserId { get; set; }
}
