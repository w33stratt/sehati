using System;

namespace Model.Notification
{
    [Flags]
    public enum NotificationType
    {
        None = 0,
        Email = 1,
        Inbox = 2,
        Mobile = 4,
        Whatsapp = 8,
        Telegram = 16,
        Sms = 32,
    }
}
