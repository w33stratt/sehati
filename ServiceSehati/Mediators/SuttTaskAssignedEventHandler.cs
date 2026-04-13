using MassTransit.Initializers;
using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Layanan;
using Model.Layanan.Sutt;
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
    public class SuttTaskAssignedEventHandler : INotificationHandler<SuttTaskAssignedEvent>
    {
        private readonly EmployeeController employeeController;
        private readonly IConfiguration configuration;
        private readonly ILayananNotificationService layananNotificationService;

        public SuttTaskAssignedEventHandler(
            EmployeeController employeeController,
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
            )
        {
            this.employeeController = employeeController;
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public async Task Handle(SuttTaskAssignedEvent nEvent, CancellationToken cancellationToken)
        {
            var approvalStatus = nEvent.ApprovalStatus;

            if (approvalStatus.HasValue && (approvalStatus == ApprovalStatus.Revise || approvalStatus == ApprovalStatus.Reject)) return;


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

        private string GetName(SuttTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var approvalStatus = nEvent.ApprovalStatus;

            switch (layananType)
            {
                case LayananType.Sutt:
                    var nextStatusSutt = GetNextStatusByApprovalStatus((SuttStatus)nextStatusNumber, approvalStatus);
                    return nextStatusSutt switch
                    {
                        SuttStatus.ApprovedByEvaluator => "Evaluasi Izin Membangun Kabel Saluran Udara atau SUTT atau Jembatan di atas Perairan",
                        SuttStatus.ApprovedByCoordinator => "Verifikasi Izin Membangun Kabel Saluran Udara atau SUTT atau Jembatan di atas Perairan oleh Koordinator",
                        SuttStatus.ApprovedByKasubdit => "Verifikasi Izin Membangun Kabel Saluran Udara atau SUTT atau Jembatan di atas Perairan oleh Kasubdit",
                        SuttStatus.ApprovedByDirektur => "Verifikasi Izin Membangun Kabel Saluran Udara atau SUTT atau Jembatan di atas Perairan oleh Direktur",
                        SuttStatus.ApprovedByKabagHukum => "Verifikasi Izin Membangun Kabel Saluran Udara atau SUTT atau Jembatan di atas Perairan oleh Kabag Hukum",
                        SuttStatus.ApprovedBySesdit => "Verifikasi Izin Membangun Kabel Saluran Udara atau SUTT atau Jembatan di atas Perairan oleh Sesdit",
                        SuttStatus.ApprovedByDirjen => "Persetujuan Izin Membangun Kabel Saluran Udara atau SUTT atau Jembatan di atas Perairan oleh Dirjen",
                        _ => "Tugas Izin Membangun Kabel Saluran Udara atau SUTT atau Jembatan di atas Perairan"
                    };
                default:
                    return "Tugas Belum Ada Nama";
            }
        }

        private string GetUrl(SuttTaskAssignedEvent nEvent)
        {
            var frontendUrl = configuration["FrontendHost"];
            var layananType = nEvent.LayananType;
            var number = nEvent.Number;

            return layananType switch
            {
                LayananType.Sutt => frontendUrl + "/layanan/pba/sutt?keywords=" + number,
                _ => frontendUrl
            };
        }

        private async Task<List<Employee>> GetEmployees(SuttTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var permitId = nEvent.Id;
            var approvalStatus = nEvent.ApprovalStatus;

            switch (layananType)
            {
                case LayananType.Sutt:
                    var nextStatusSutt = GetNextStatusByApprovalStatus((SuttStatus)nextStatusNumber, approvalStatus);

                    return nextStatusSutt switch
                    {
                        SuttStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<SuttEvaluator, Sutt, long>(permitId),
                        SuttStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SuttCoordinator, null),
                        SuttStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SuttKasubdit, null),
                        SuttStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SuttDirektur, null),
                        SuttStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        SuttStatus.ApprovedBySesdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SesditHubla, null),
                        SuttStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                default:
                    return [];
            }
        }

        private SuttStatus GetNextStatusByApprovalStatus(SuttStatus nextStatusSutt, ApprovalStatus? approvalStatus)
        {
            if (approvalStatus == ApprovalStatus.Return)
            {
                switch (nextStatusSutt)
                {
                    case SuttStatus.ApprovedByKasubdit: nextStatusSutt = SuttStatus.ApprovedByEvaluator; break;
                    case SuttStatus.ApprovedByDirektur: nextStatusSutt = SuttStatus.ApprovedByCoordinator; break;
                    case SuttStatus.ApprovedByKabagHukum: nextStatusSutt = SuttStatus.ApprovedByKasubdit; break;
                    case SuttStatus.ApprovedBySesdit: nextStatusSutt = SuttStatus.ApprovedByEvaluator; break;
                    case SuttStatus.ApprovedByDirjen: nextStatusSutt = SuttStatus.ApprovedByEvaluator; break;
                }
            }

            return nextStatusSutt;
        }

    }
}
