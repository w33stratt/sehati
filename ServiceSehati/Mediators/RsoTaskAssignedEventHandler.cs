using MassTransit.Initializers;
using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Layanan;
using Model.Layanan.RSO;
using Model.Notification;
using Model.Notification.Dto;
using ServiceSehati.Controllers;
using ServiceSehati.Services.Interfaces;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace ServiceSehati.Mediators
{
    public class RsoTaskAssignedEventHandler : INotificationHandler<RsoTaskAssignedEvent>
    {
        private readonly EmployeeController employeeController;
        private readonly IConfiguration configuration;
        private readonly ILayananNotificationService layananNotificationService;

        public RsoTaskAssignedEventHandler(
            EmployeeController employeeController,
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
            )
        {
            this.employeeController = employeeController;
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public async Task Handle(RsoTaskAssignedEvent nEvent, CancellationToken cancellationToken)
        {
            var taskName = GetName(nEvent);
            var taskUrl = GetUrl(nEvent);

            List<string> emails;
            List<string> phoneNumbers;

            var nextStatusNumber = (RsoStatus)nEvent.NextStatusNumber;
            if (nextStatusNumber == RsoStatus.PresentationUpload)
            {
                emails = [nEvent.Company.Email];
                phoneNumbers = [nEvent.Company.PhoneNumber];
            }
            else
            {
                var taskEmployees = await GetEmployees(nEvent);
                emails = taskEmployees.Select(e => e.Email).ToList();
                phoneNumbers = taskEmployees.Select(e => e.PhoneNumber).ToList();
            }

            if (emails.Count == 0)
                return;

            var notification = new NotificationDto
            {
                Type = NotificationType.Email | NotificationType.Whatsapp,
                Emails = emails,
                PhoneNumbers = phoneNumbers,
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

        private string GetName(RsoTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var approvalStatus = nEvent.ApprovalStatus;
            var nextStatusNumber = nEvent.NextStatusNumber;

            if (approvalStatus.HasValue && approvalStatus.Value == ApprovalStatus.Return)
                nextStatusNumber = GetReturnStatusNumber(layananType, nextStatusNumber);

            switch (layananType)
            {
                case LayananType.Rso:
                    var rsoNextStatus = (RsoStatus)nextStatusNumber;
                    return rsoNextStatus switch
                    {
                        RsoStatus.AuditDateAssigned => "Penentuan Tanggal Presentasi RSO",
                        RsoStatus.PresentationUpload => "Unggah Berita Acara Presentasi RSO",
                        RsoStatus.ApprovedByEvaluator => "Evaluasi RSO",
                        RsoStatus.ApprovedByCoordinator => "Verifikasi RSO oleh Koordinator",
                        RsoStatus.ApprovedByKasubdit => "Verifikasi RSO oleh Kasubdit",
                        RsoStatus.ApprovedByDirektur => "Verifikasi RSO oleh Direktur",
                        RsoStatus.ApprovedByKabagHukum => "Verifikasi RSO oleh Kabag Hukum",
                        RsoStatus.ApprovedBySesdit => "Verifikasi RSO oleh Sesdit",
                        RsoStatus.ApprovedByDirjen => "Persetujuan RSO oleh Dirjen",
                        _ => "Tugas RSO"
                    };
                default:
                    return "Tugas Belum Ada Nama";
            }
        }

        private string GetUrl(RsoTaskAssignedEvent nEvent)
        {
            var frontendUrl = configuration["FrontendHost"];
            var layananType = nEvent.LayananType;
            var number = nEvent.Number;

            return layananType switch
            {
                LayananType.Rso => frontendUrl + "/layanan/rso?keywords=" + number,
                _ => frontendUrl
            };
        }

        private async Task<List<Employee>> GetEmployees(RsoTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var satkerCode = nEvent.SatuanKerjaCode;
            var approvalStatus = nEvent.ApprovalStatus;
            var nextStatusNumber = nEvent.NextStatusNumber;

            var isReturn = approvalStatus.HasValue && approvalStatus.Value == ApprovalStatus.Return;
            if (isReturn)
                nextStatusNumber = GetReturnStatusNumber(layananType, nextStatusNumber);

            switch (layananType)
            {
                case LayananType.Rso:
                    var rsoNextStatus = (RsoStatus)nextStatusNumber;
                    return rsoNextStatus switch
                    {
                        RsoStatus.AuditDateAssigned => await employeeController.GetEvaluatorEmployeesByPermitAsync<RsoEvaluator, Rso, long>(nEvent.Id),
                        RsoStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<RsoEvaluator, Rso, long>(nEvent.Id),
                        RsoStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.RsoCoordinator, null),
                        RsoStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.RsoKasubdit, null),
                        RsoStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.RsoDirektur, null),
                        RsoStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        RsoStatus.ApprovedBySesdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SesditHubla, null),
                        RsoStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                default:
                    return [];
            }
        }

        private int GetReturnStatusNumber(LayananType layananType, int nextStatusNumber)
        {
            switch (layananType)
            {
                case LayananType.Rso:
                    var rsoNextStatus = (RsoStatus)nextStatusNumber;
                    return rsoNextStatus switch
                    {
                        RsoStatus.ApprovedByKasubdit => (int)RsoStatus.ApprovedByEvaluator,
                        RsoStatus.ApprovedByDirektur => (int)RsoStatus.ApprovedByCoordinator,
                        RsoStatus.ApprovedByKabagHukum => (int)RsoStatus.ApprovedByKasubdit,
                        RsoStatus.ApprovedBySesdit => (int)RsoStatus.ApprovedByEvaluator,
                        RsoStatus.ApprovedByDirjen => (int)RsoStatus.ApprovedByKabagHukum,
                        RsoStatus.InvoiceGenerated => (int)RsoStatus.ApprovedByKabagHukum,
                        _ => -1
                    };
                default:
                    return -1;
            }
        }
    }
}
