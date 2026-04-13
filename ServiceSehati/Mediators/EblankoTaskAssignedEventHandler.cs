using MassTransit.Initializers;
using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Layanan.EBLANKO;
using Model.Notification;
using Model.Notification.Dto;
using Model.Task;
using ServiceSehati.Controllers;
using ServiceSehati.Services.Interfaces;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace ServiceSehati.Mediators
{
    public class EblankoTaskAssignedEventHandler : INotificationHandler<EblankoTaskAssignedEvent>
    {
        private readonly EmployeeController employeeController;
        private readonly IConfiguration configuration;
        private readonly ILayananNotificationService layananNotificationService;

        public EblankoTaskAssignedEventHandler(
            EmployeeController employeeController,
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
        )
        {
            this.employeeController = employeeController;
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public async Task Handle(EblankoTaskAssignedEvent nEvent, CancellationToken cancellationToken)
        {
            var taskName = GetName(nEvent);
            var taskUrl = GetUrl(nEvent);
            var taskEmployees = await GetEmployees(nEvent);

            var notification = new NotificationDto
            {
                Type = NotificationType.Email | NotificationType.Whatsapp,
                Emails = taskEmployees.Select(e => e.Email).ToList(),
                PhoneNumbers = taskEmployees.Select(e => e.PhoneNumber).ToList(),
                Payload = new Dictionary<string, string>
                {
                    { "Number", nEvent.Number },
                    { "TaskName", taskName },
                    { "Title", taskName },                    
                    { "Url", taskUrl }
                }
            };            

            await layananNotificationService.SendTaskAsync(notification);
        }

        private string GetName(EblankoTaskAssignedEvent nEvent)
        {
            var nextStatusNumber = nEvent.NextStatusNumber;
            var nextStatus = (EblankoStatus)nextStatusNumber;

            return nextStatus switch
            {
                EblankoStatus.VerifiedByCoordinator => "Persetujuan EBLANKO olek Koordinator",
                EblankoStatus.VerifiedByTreasurer => "Persetujuan EBLANKO olek Bendahara",
                _ => "Tugas EBLANKO"
            };
        }

        private string GetUrl(EblankoTaskAssignedEvent nEvent)
        {
            var frontendUrl = configuration["FrontendHost"];
            var number = nEvent.Number;
            return frontendUrl + "/layanan/eblanko/permit?keywords=" + number;
        }

        private async Task<List<Employee>> GetEmployees(EblankoTaskAssignedEvent nEvent)
        {
            var nextStatusNumber = nEvent.NextStatusNumber;
            var satkerCode = nEvent.SatuanKerjaCode;

            var nextStatus = (EblankoStatus)nextStatusNumber;
            return nextStatus switch
            {
                EblankoStatus.VerifiedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.EblankoOperator, satkerCode),
                EblankoStatus.VerifiedByTreasurer => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.EblankoTreasurer, satkerCode),
                _ => []
            };
        }
    }
}
