using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using MicrovacWebCore.Helpers;
using Model;
using Model.Job;
using Model.Notification;
using Model.Notification.Dto;
using Model.Whatsapp;
using ServiceSehati.Data;
using ServiceSehati.Helpers;
using ServiceSehati.Services.Interfaces;
using System;
using System.IO;
using System.Linq;
using System.Linq.Dynamic.Core;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Base;

public class BaseLayananNotificationService : ILayananNotificationService
{
    protected readonly SehatiDbContext dbContext;
    protected readonly ILogger<BaseLayananNotificationService> logger;
    protected readonly IJobService jobService;
    protected readonly IWhatsappService whatsappService;
    protected readonly string from = "nurul@ciaoindo.com";
    protected readonly WhatsappSettings whatsappSettings;

    public BaseLayananNotificationService(
        SehatiDbContext dbContext,
        ILogger<BaseLayananNotificationService> logger,
        IJobService jobService,
        IWhatsappService whatsappService,
        IOptions<WhatsappSettings> whatsappSettings
    )
    {
        this.dbContext = dbContext;
        this.logger = logger;
        this.jobService = jobService;
        this.whatsappService = whatsappService;
        this.whatsappSettings = whatsappSettings.Value;
    }

    public async Task SendEventAsync(NotificationDto notification)
    {
        var type = notification.Type;
        var hasEmail = (type & NotificationType.Email) != 0;
        var hasWhatsapp = (type & NotificationType.Whatsapp) != 0;
        var hasInbox = (type & NotificationType.Inbox) != 0;

        notification.Payload.TryGetValue("Number", out var number);
        notification.Payload.TryGetValue("Url", out var url);
        notification.Payload.TryGetValue("EventName", out var eventName);
        var hasNib = notification.Payload.TryGetValue("Nib", out var nib);

        if (hasEmail)
        {
            foreach (var email in notification.Emails)
            {
                try
                {
                    notification.Payload.TryGetValue("Title", out var title);
                    await SendEventEmailAsync(number, url, eventName, email, title);
                }
                catch (Exception ex)
                {
                    logger.LogError(ex, "Failed to send email to {@Email}", email);
                }
            }
        }

        if (hasWhatsapp)
        {
            foreach (var phoneNumber in notification.PhoneNumbers)
            {
                if (string.IsNullOrEmpty(phoneNumber))
                    continue;

                try
                {
                    await SendEventWhatsappAsync(number, url, eventName, phoneNumber);
                }
                catch (Exception ex)
                {
                    logger.LogError(ex, "Failed to send WhatsApp message to {@PhoneNumber}", phoneNumber);
                }
            }
        }

        if (hasInbox && hasNib)
        {
            try
            {
                var companyUsers = await dbContext.Set<SehatiUser>()
                    .Where(e => e.FkCompanyId == nib)
                    .AsNoTracking()
                    .ToListAsync();

                foreach (var companyUser in companyUsers)
                {
                    var inboxNotification = new Notification
                    {
                        Message = "Permohonan dengan nomor ${0} ${1}",
                        Payload = [number, eventName.ToLower()],
                        Type = NotificationType.Inbox,
                        FkUserId = companyUser.Id
                    };

                    dbContext.Add(inboxNotification);
                    await dbContext.SaveChangesAsync();
                }                 
            }
            catch (Exception ex)
            {
                logger.LogError(ex, "Failed to send inbox message to {@Nib}", nib);
            }
        }
    }

    public async Task SendDownloadAsync(NotificationDto notification)
    {
        var type = notification.Type;
        var hasEmail = (type & NotificationType.Email) != 0;
        var hasWhatsapp = (type & NotificationType.Whatsapp) != 0;

        notification.Payload.TryGetValue("Number", out var number);
        notification.Payload.TryGetValue("Url", out var url);

        if (hasEmail)
        {
            foreach (var email in notification.Emails)
            {
                try
                {
                    notification.Payload.TryGetValue("Title", out var title);
                    await SendDownloadEmailAsync(number, url, email, title);
                }
                catch (Exception ex)
                {
                    logger.LogError(ex, "Failed to send email to {@Email}", email);
                }
            }
        }

        if (hasWhatsapp)
        {
            foreach (var phoneNumber in notification.PhoneNumbers)
            {
                if (string.IsNullOrEmpty(phoneNumber))
                    continue;

                try
                {
                    await SendDownloadWhatsappAsync(number, url, phoneNumber);
                }
                catch (Exception ex)
                {
                    logger.LogError(ex, "Failed to send WhatsApp message to {@PhoneNumber}", phoneNumber);
                }
            }
        }
    }

    public async Task SendInvoiceAsync(NotificationDto notification)
    {
        var type = notification.Type;
        var hasEmail = (type & NotificationType.Email) != 0;
        var hasWhatsapp = (type & NotificationType.Whatsapp) != 0;

        notification.Payload.TryGetValue("Number", out var number);
        notification.Payload.TryGetValue("Url", out var url);

        if (hasEmail)
        {
            foreach (var email in notification.Emails)
            {
                try
                {
                    notification.Payload.TryGetValue("Title", out var title);
                    await SendInvoiceEmailAsync(number, url, email, title);
                }
                catch (Exception ex)
                {
                    logger.LogError(ex, "Failed to send email to {@Email}", email);
                }
            }
        }

        if (hasWhatsapp)
        {
            foreach (var phoneNumber in notification.PhoneNumbers)
            {
                if (string.IsNullOrEmpty(phoneNumber))
                {
                    continue;
                }

                try
                {
                    await SendInvoiceWhatsappAsync(number, url, phoneNumber);
                }
                catch (Exception ex)
                {
                    logger.LogError(ex, "Failed to send WhatsApp message to {@PhoneNumber}", phoneNumber);
                }
            }
        }
    }

    public async Task SendTaskAsync(NotificationDto notification)
    {
        var type = notification.Type;
        var hasEmail = (type & NotificationType.Email) != 0;
        var hasWhatsapp = (type & NotificationType.Whatsapp) != 0;

        notification.Payload.TryGetValue("Number", out var number);
        notification.Payload.TryGetValue("TaskName", out var taskName);
        notification.Payload.TryGetValue("Url", out var url);        

        if (hasEmail)
        {
            foreach (var email in notification.Emails)
            {
                try
                {
                    notification.Payload.TryGetValue("Title", out var title);
                    await SendTaskEmailAsync(number, taskName, url, email, title);
                }
                catch (Exception ex)
                {
                    logger.LogError(ex, "Failed to send email to {@Email}", email);
                }
            }
        }

        if (hasWhatsapp)
        {
            foreach (var phoneNumber in notification.PhoneNumbers)
            {
                if (string.IsNullOrEmpty(phoneNumber))
                    continue;

                try
                {
                    await SendTaskWhatsappAsync(number, taskName, url, phoneNumber);
                }
                catch (Exception ex)
                {
                    logger.LogError(ex, "Failed to send WhatsApp message to {@PhoneNumber}", phoneNumber);
                }
            }
        }
    }

    public async Task SendCurrentStatusAsync(NotificationDto notification)
    {
        var type = notification.Type;
        var hasEmail = (type & NotificationType.Email) != 0;
        var hasWhatsapp = (type & NotificationType.Whatsapp) != 0;

        notification.Payload.TryGetValue("Number", out var number);
        notification.Payload.TryGetValue("TaskName", out var taskName);
        notification.Payload.TryGetValue("Url", out var url);

        if (hasEmail)
        {
            foreach (var email in notification.Emails)
            {
                try
                {
                    notification.Payload.TryGetValue("Title", out var title);
                    await SendCurrentStatusEmailAsync(number, taskName, url, email, title);
                }
                catch (Exception ex)
                {
                    logger.LogError(ex, "Failed to send email to {@Email}", email);
                }
            }
        }

        if (hasWhatsapp)
        {
            foreach (var phoneNumber in notification.PhoneNumbers)
            {
                if (string.IsNullOrEmpty(phoneNumber))
                {
                    continue;
                }

                try
                {
                    await SendTaskWhatsappAsync(number, taskName, url, phoneNumber);
                }
                catch (Exception ex)
                {
                    logger.LogError(ex, "Failed to send WhatsApp message to {@PhoneNumber}", phoneNumber);
                }
            }
        }
    }

    protected async Task<RequestResult> SendEventEmailAsync(string number, string layananUrl, string eventName, string email, string title)
    {
        using (StreamReader reader = new(@"Static/Templates/Email/EventNotification.html"))
        {
            var template = await reader.ReadToEndAsync();
            var body = string.Format(template, number, eventName.ToLower(), layananUrl);
            var result = await jobService.SendEmailAsync(new EmailRequestDto
            {
                From = from,
                To = email,
                Body = body,
                Title = title
            });

            return result;
        }
    }

    protected async Task<bool> SendEventWhatsappAsync(string number, string layananUrl, string eventName, string phoneNumber)
    {
        var message = new SendWhatsappMessageRequestDto
        {
            ToNumber = FormatPhoneNumber(phoneNumber),
            ToName = "-",
            ChannelIntegrationId = whatsappSettings.ChannelIntegrationId,
            MessageTemplateId = whatsappSettings.Templates["DjplPublicSubmitted"],
            Language = new SendWhatsappMessageRequestLanguageDto { Code = "id" },
            Parameters = new SendWhatsappMessageRequestParametersDto
            {
                Body = [
                    new SendWhatsappMessageRequestParametersBodyDto { Key = "1", Value = "01", ValueText = number },
                    new SendWhatsappMessageRequestParametersBodyDto { Key = "2", Value = "02", ValueText = layananUrl },
                ]
            }
        };

        return await whatsappService.SendMessageAsync(message);
    }

    protected async Task<RequestResult> SendDownloadEmailAsync(string number, string downloadUrl, string email, string title)
    {
        using (StreamReader reader = new(@"Static/Templates/Email/LayananDownloadNotification.html"))
        {
            var template = await reader.ReadToEndAsync();
            var body = string.Format(template, number, downloadUrl);
            var result = await jobService.SendEmailAsync(new EmailRequestDto
            {
                From = from,
                To = email,
                Body = body,
                Title = title
            });

            return result;
        }
    }

    protected async Task<bool> SendDownloadWhatsappAsync(string number, string downloadUrl, string phoneNumber)
    {
        var message = new SendWhatsappMessageRequestDto
        {
            ToNumber = FormatPhoneNumber(phoneNumber),
            ToName = "-",
            ChannelIntegrationId = whatsappSettings.ChannelIntegrationId,
            MessageTemplateId = whatsappSettings.Templates["DjplPublicApproved"],
            Language = new SendWhatsappMessageRequestLanguageDto { Code = "id" },
            Parameters = new SendWhatsappMessageRequestParametersDto
            {
                Body = [
                    new SendWhatsappMessageRequestParametersBodyDto { Key = "1", Value = "01", ValueText = number },
                    new SendWhatsappMessageRequestParametersBodyDto { Key = "2", Value = "02", ValueText = downloadUrl },
                ]
            }
        };

        return await whatsappService.SendMessageAsync(message);
    }

    protected async Task<RequestResult> SendInvoiceEmailAsync(string number, string downloadUrl, string email, string title)
    {
        using (StreamReader reader = new(@"Static/Templates/Email/InvoiceDownloadNotification.html"))
        {
            var template = await reader.ReadToEndAsync();
            var body = string.Format(template, number, downloadUrl);
            var result = await jobService.SendEmailAsync(new EmailRequestDto
            {
                From = from,
                To = email,
                Body = body,
                Title = title
            });

            return result;
        }
    }

    protected async Task<bool> SendInvoiceWhatsappAsync(string number, string downloadUrl, string phoneNumber)
    {
        var message = new SendWhatsappMessageRequestDto
        {
            ToNumber = FormatPhoneNumber(phoneNumber),
            ToName = "-",
            ChannelIntegrationId = whatsappSettings.ChannelIntegrationId,
            MessageTemplateId = whatsappSettings.Templates["DjplPublicInvoice"],
            Language = new SendWhatsappMessageRequestLanguageDto { Code = "id" },
            Parameters = new SendWhatsappMessageRequestParametersDto
            {
                Body = [
                  new SendWhatsappMessageRequestParametersBodyDto { Key = "1", Value = "01", ValueText = number },
                    new SendWhatsappMessageRequestParametersBodyDto { Key = "2", Value = "02", ValueText = downloadUrl },
                ]
            }
        };

        return await whatsappService.SendMessageAsync(message);
    }

    protected async Task<RequestResult> SendTaskEmailAsync(string number, string taskName, string taskUrl, string email, string title)
    {
        using (StreamReader reader = new(@"Static/Templates/Email/TaskNotification.html"))
        {
            var template = await reader.ReadToEndAsync();
            var body = string.Format(template, taskName, number);
            var result = await jobService.SendEmailAsync(new EmailRequestDto
            {
                From = from,
                To = email,
                Body = body,
                Title = title
            });

            return result;
        }
    }

    protected async Task<RequestResult> SendCurrentStatusEmailAsync(string number, string taskName, string taskUrl, string email, string title)
    {
        using (StreamReader reader = new(@"Static/Templates/Email/CurrentStatusNotification.html"))
        {
            var template = await reader.ReadToEndAsync();
            var body = string.Format(template, taskName, number);
            var result = await jobService.SendEmailAsync(new EmailRequestDto
            {
                From = from,
                To = email,
                Body = body,
                Title = title
            });

            return result;
        }
    }

    protected async Task<bool> SendTaskWhatsappAsync(string number, string taskName, string taskUrl, string phoneNumber)
    {
        var message = new SendWhatsappMessageRequestDto
        {
            ToNumber = FormatPhoneNumber(phoneNumber),
            ToName = "-",
            ChannelIntegrationId = whatsappSettings.ChannelIntegrationId,
            MessageTemplateId = whatsappSettings.Templates["DjplInternalTask"],
            Language = new SendWhatsappMessageRequestLanguageDto { Code = "id" },
            Parameters = new SendWhatsappMessageRequestParametersDto
            {
                Body = [
                    new SendWhatsappMessageRequestParametersBodyDto { Key = "1", Value = "01", ValueText = taskName },
                    new SendWhatsappMessageRequestParametersBodyDto { Key = "2", Value = "02", ValueText = number },
                    new SendWhatsappMessageRequestParametersBodyDto { Key = "3", Value = "03", ValueText = taskUrl },
                ]
            }
        };

        return await whatsappService.SendMessageAsync(message);
    }

    private string FormatPhoneNumber(string phoneNumber)
    {
        return "62" + phoneNumber.Trim().TrimStart('0').TrimStart("62");
    }
}
