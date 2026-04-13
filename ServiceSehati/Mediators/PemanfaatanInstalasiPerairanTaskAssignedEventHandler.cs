using MassTransit.Initializers;
using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Layanan;
using Model.Layanan.PemanfaatanInstalasiPerairan;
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
    public class PemanfaatanInstalasiPerairanTaskAssignedEventHandler : INotificationHandler<PemanfaatanInstalasiPerairanTaskAssignedEvent>
    {
        private readonly EmployeeController employeeController;
        private readonly IConfiguration configuration;
        private readonly ILayananNotificationService layananNotificationService;

        public PemanfaatanInstalasiPerairanTaskAssignedEventHandler(
            EmployeeController employeeController,
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
            )
        {
            this.employeeController = employeeController;
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public async Task Handle(PemanfaatanInstalasiPerairanTaskAssignedEvent nEvent, CancellationToken cancellationToken)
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

        private string GetName(PemanfaatanInstalasiPerairanTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var approvalStatus = nEvent.ApprovalStatus;

            switch (layananType)
            {
                case LayananType.PemanfaatanInstalasiPerairan:
                    var nextStatusPemanfaatanInstalasiPerairan = GetNextStatusByApprovalStatus((PemanfaatanInstalasiPerairanStatus)nextStatusNumber, approvalStatus);
                    return nextStatusPemanfaatanInstalasiPerairan switch
                    {
                        PemanfaatanInstalasiPerairanStatus.ApprovedByEvaluator => "Evaluasi Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan dan/atau Instalasi di Perairan",
                        PemanfaatanInstalasiPerairanStatus.ApprovedByCoordinator => "Verifikasi Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan dan/atau Instalasi di Perairan oleh Koordinator",
                        PemanfaatanInstalasiPerairanStatus.ApprovedByKasubdit => "Verifikasi Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan dan/atau Instalasi di Perairan oleh Kasubdit",
                        PemanfaatanInstalasiPerairanStatus.ApprovedByDirektur => "Verifikasi Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan dan/atau Instalasi di Perairan oleh Direktur",
                        PemanfaatanInstalasiPerairanStatus.ApprovedByKabagHukum => "Verifikasi Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan dan/atau Instalasi di Perairan oleh Kabag Hukum",
                        PemanfaatanInstalasiPerairanStatus.ApprovedBySesdit => "Verifikasi Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan dan/atau Instalasi di Perairan oleh Sesdit",
                        PemanfaatanInstalasiPerairanStatus.ApprovedByDirjen => "Persetujuan Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan dan/atau Instalasi di Perairan oleh Dirjen",
                        _ => "Tugas Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan dan/atau Instalasi di Perairan"
                    };
                default:
                    return "Tugas Belum Ada Nama";
            }
        }

        private string GetUrl(PemanfaatanInstalasiPerairanTaskAssignedEvent nEvent)
        {
            var frontendUrl = configuration["FrontendHost"];
            var layananType = nEvent.LayananType;
            var number = nEvent.Number;

            return layananType switch
            {
                LayananType.PemanfaatanInstalasiPerairan => frontendUrl + "/layanan/pba/pemanfaatan-instalasi-perairan?keywords=" + number,
                _ => frontendUrl
            };
        }

        private async Task<List<Employee>> GetEmployees(PemanfaatanInstalasiPerairanTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var permitId = nEvent.Id;
            var approvalStatus = nEvent.ApprovalStatus;

            switch (layananType)
            {
                case LayananType.PemanfaatanInstalasiPerairan:
                    var nextStatusPemanfaatanInstalasiPerairan = GetNextStatusByApprovalStatus((PemanfaatanInstalasiPerairanStatus)nextStatusNumber, approvalStatus);

                    return nextStatusPemanfaatanInstalasiPerairan switch
                    {
                        PemanfaatanInstalasiPerairanStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PemanfaatanInstalasiPerairanEvaluator, PemanfaatanInstalasiPerairan, long>(permitId),
                        PemanfaatanInstalasiPerairanStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PemanfaatanInstalasiPerairanCoordinator, null),
                        PemanfaatanInstalasiPerairanStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PemanfaatanInstalasiPerairanKasubdit, null),
                        PemanfaatanInstalasiPerairanStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PemanfaatanInstalasiPerairanDirektur, null),
                        PemanfaatanInstalasiPerairanStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        PemanfaatanInstalasiPerairanStatus.ApprovedBySesdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SesditHubla, null),
                        PemanfaatanInstalasiPerairanStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                default:
                    return [];
            }
        }

        private PemanfaatanInstalasiPerairanStatus GetNextStatusByApprovalStatus(PemanfaatanInstalasiPerairanStatus nextStatusPemanfaatanInstalasiPerairan, ApprovalStatus? approvalStatus)
        {
            if (approvalStatus == ApprovalStatus.Return)
            {
                switch (nextStatusPemanfaatanInstalasiPerairan)
                {
                    case PemanfaatanInstalasiPerairanStatus.ApprovedByKasubdit: nextStatusPemanfaatanInstalasiPerairan = PemanfaatanInstalasiPerairanStatus.ApprovedByEvaluator; break;
                    case PemanfaatanInstalasiPerairanStatus.ApprovedByDirektur: nextStatusPemanfaatanInstalasiPerairan = PemanfaatanInstalasiPerairanStatus.ApprovedByCoordinator; break;
                    case PemanfaatanInstalasiPerairanStatus.ApprovedByKabagHukum: nextStatusPemanfaatanInstalasiPerairan = PemanfaatanInstalasiPerairanStatus.ApprovedByKasubdit; break;
                    case PemanfaatanInstalasiPerairanStatus.ApprovedBySesdit: nextStatusPemanfaatanInstalasiPerairan = PemanfaatanInstalasiPerairanStatus.ApprovedByEvaluator; break;
                    case PemanfaatanInstalasiPerairanStatus.ApprovedByDirjen: nextStatusPemanfaatanInstalasiPerairan = PemanfaatanInstalasiPerairanStatus.ApprovedByEvaluator; break;
                }
            }

            return nextStatusPemanfaatanInstalasiPerairan;
        }

    }
}
