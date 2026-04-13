using System.Collections.Generic;
using System.IO;
using System.Net.Mail;
using System.Threading.Tasks;

namespace ServiceDwh.Services
{
    public interface IEmailService
    {
        Task Send(string to, string title, string body);

        Task Send(string to, string title, string body, List<EmailAttachment> attachments);

        Task Send(string to, string title, string body, EmailAttachment attachment);
    }
}
