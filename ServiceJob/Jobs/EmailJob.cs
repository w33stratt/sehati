using Hangfire;
using Microsoft.Extensions.Logging;
using Model.Job;
using ServiceJob.Services;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace ServiceJob.Jobs
{
    public class EmailJob
    {
        private readonly ILogger<EmailJob> logger;
        private readonly IEmailService emailService;

        public EmailJob(ILogger<EmailJob> logger, IEmailService emailService)
        {
            this.logger = logger;
            this.emailService = emailService;
        }

        [Queue("email")]
        public async Task SendAsync(EmailRequestDto model)
        {
            var attachments = new List<EmailAttachment>();

            foreach (var fileName in model.Attachments.Keys)
                attachments.Add(new EmailAttachment(fileName, Convert.FromBase64String(model.Attachments[fileName])));

            await emailService.SendAsync(model.To, model.Title, model.Body, attachments);
        }
    }
}
