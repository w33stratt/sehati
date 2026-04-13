using System.Collections.Generic;

namespace Model.Notification.Dto;
public class NotificationDto
{
    public NotificationType Type { get; set; }
    public List<string> Emails { get; set; } = [];
    public List<string> PhoneNumbers { get; set; } = [];
    public Dictionary<string, string> Payload { get; set; } = [];
}
