using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.Http;
using System.Net.Mail;
using System.Threading.Tasks;

namespace ServiceDwh.Services
{
    public class EmailAttachment 
    { 
        // Dont forget to dispose the attachment!
        public Stream Data { get; set; }
        public string Name { get; set; }

        public EmailAttachment(string name, Stream data) 
        {
            Data = data;
            Name = name;
        }

        public EmailAttachment(string name, byte[] data)
        {
            Data = new MemoryStream(data);
            Name = name;
        }
    }

    public class EmailService : IEmailService
    {
        private const string DisplayName = "Saksi Demokrasi";
        private readonly string host;
        private readonly int port;
        private readonly string username;
        private readonly string password;
        private readonly string from;
        private readonly ILogger<EmailService> logger;

        public EmailService(
            IConfiguration configuration,
            ILogger<EmailService> logger
        )
        {
            host = configuration.GetSection("Email").GetSection("Host").Value;
            port = int.Parse(configuration.GetSection("Email").GetSection("Port").Value);
            username = configuration.GetSection("Email").GetSection("Username").Value;
            password = configuration.GetSection("Email").GetSection("Password").Value;
            from = configuration.GetSection("Email").GetSection("FromAddress").Value;
            this.logger = logger;
        }

        public async Task Send(string to, string title, string body)
        {
            await Send(to, title, body, new List<EmailAttachment>());
        }

        public async Task Send(string to, string title, string body, EmailAttachment attachment)
        {
            await Send(to, title, body, new List<EmailAttachment> { attachment });
        }

        public async Task Send(string to, string title, string body, List<EmailAttachment> attachments)
        {
            var fromAddress = new MailAddress(from, DisplayName);

            var smtp = new SmtpClient
            {
                Host = host,
                Port = port,
                EnableSsl = true,
                DeliveryMethod = SmtpDeliveryMethod.Network,
                UseDefaultCredentials = false,
                Credentials = new NetworkCredential(username, password)
            };

            using (StreamReader reader = new StreamReader(@"Static/Templates/Email/EmailTemplate.html"))
            {
                var template = reader.ReadToEnd();
                template = template.Replace("{to}", to);
                template = template.Replace("{body}", body);

                using (var message = new MailMessage()
                {
                    IsBodyHtml = true,
                    Subject = title,
                    Body = template
                })
                {
                    message.From = fromAddress;
                    message.To.Add(new MailAddress(to));

                    attachments.ForEach(attachment =>
                    {
                        message.Attachments.Add(new Attachment(attachment.Data, attachment.Name));
                    });

                    await smtp.SendMailAsync(message);

                    // Dispose message and attachments
                    message.Dispose();
                }
            }
        }
    }
}