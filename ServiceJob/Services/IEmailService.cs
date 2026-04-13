using System;
using System.Collections.Generic;
using System.IO;
using System.Threading.Tasks;

namespace ServiceJob.Services
{
    public interface IEmailService
    {
        Task SendAsync(string to, string title, string body);
        Task SendAsync(string to, string title, string body, List<EmailAttachment> attachments);
        Task SendAsync(string to, string title, string body, EmailAttachment attachment);
    }

    public class EmailAttachment : IDisposable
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

        public void Dispose()
        {
            Data.Dispose();
        }
    }
}
