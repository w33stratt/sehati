using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using MimeKit;
using System.Collections.Generic;
using System.IO;
using System.Threading.Tasks;

namespace ServiceJob.Services
{
    public class MailKitService : IEmailService
    {
        private readonly string host;
        private readonly int port;
        private readonly string username;
        private readonly string password;
        private readonly string from;
        private readonly ILogger<MailKitService> logger;

        public MailKitService(
            IConfiguration configuration,
            ILogger<MailKitService> logger
        )
        {
            host = configuration.GetSection("Email").GetSection("Host").Value;
            port = int.Parse(configuration.GetSection("Email").GetSection("Port").Value);
            username = configuration.GetSection("Email").GetSection("Username").Value;
            password = configuration.GetSection("Email").GetSection("Password").Value;
            from = configuration.GetSection("Email").GetSection("FromAddress").Value;
            this.logger = logger;
        }

        public async Task SendAsync(string to, string title, string body)
        {
            await SendAsync(to, title, body, new List<EmailAttachment>());
        }

        public async Task SendAsync(string to, string title, string body, EmailAttachment attachment)
        {
            await SendAsync(to, title, body, new List<EmailAttachment> { attachment });
        }

        public async Task SendAsync(string to, string title, string body, List<EmailAttachment> attachments)
        {
            using (StreamReader reader = new(@"Static/Templates/Email/Base.html"))
            {
                var template = await reader.ReadToEndAsync();
                template = template.Replace("{to}", to);
                template = template.Replace("{body}", body);

                var builder = new BodyBuilder();
                builder.HtmlBody = template;
                foreach (var attachment in attachments)
                    builder.Attachments.Add(attachment.Name, attachment.Data);

                var message = new MimeMessage();
                message.From.Add(new MailboxAddress("HUB MARITIM", from));
                message.To.Add(new MailboxAddress(to, to));
                message.Subject = title;
                message.Body = builder.ToMessageBody();
                
                using (var client = new SmtpClient())
                {
                    await client.ConnectAsync(host, port, SecureSocketOptions.StartTls);
                    await client.AuthenticateAsync(username, password);
                    await client.SendAsync(message);
                    await client.DisconnectAsync(true);

                    foreach (var attachment in attachments)
                        attachment.Dispose();
                }                
            }
        }        
    }
}
