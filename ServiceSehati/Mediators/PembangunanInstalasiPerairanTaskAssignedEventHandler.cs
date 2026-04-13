using MassTransit.Initializers;
using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Layanan;
using Model.Layanan.PembangunanInstalasiPerairan;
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
    public class PembangunanInstalasiPerairanTaskAssignedEventHandler : INotificationHandler<PembangunanInstalasiPerairanTaskAssignedEvent>
    {
        private readonly EmployeeController employeeController;
        private readonly IConfiguration configuration;
        private readonly ILayananNotificationService layananNotificationService;

        public PembangunanInstalasiPerairanTaskAssignedEventHandler(
            EmployeeController employeeController,
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
            )
        {
            this.employeeController = employeeController;
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public async Task Handle(PembangunanInstalasiPerairanTaskAssignedEvent nEvent, CancellationToken cancellationToken)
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

        private string GetName(PembangunanInstalasiPerairanTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var approvalStatus = nEvent.ApprovalStatus;

            switch (layananType)
            {
                case LayananType.PembangunanInstalasiPerairan:
                    var nextStatusPembangunanInstalasiPerairan = GetNextStatusByApprovalStatus((PembangunanInstalasiPerairanStatus)nextStatusNumber, approvalStatus);
                    return nextStatusPembangunanInstalasiPerairan switch
                    {
                        PembangunanInstalasiPerairanStatus.ApprovedByEvaluator => "Evaluasi Izin Membangun Bangunan Instalasi di Perairan",
                        PembangunanInstalasiPerairanStatus.ApprovedByCoordinator => "Verifikasi Izin Membangun Bangunan Instalasi di Perairan oleh Koordinator",
                        PembangunanInstalasiPerairanStatus.ApprovedByKasubdit => "Verifikasi Izin Membangun Bangunan Instalasi di Perairan oleh Kasubdit",
                        PembangunanInstalasiPerairanStatus.ApprovedByDirektur => "Verifikasi Izin Membangun Bangunan Instalasi di Perairan oleh Direktur",
                        PembangunanInstalasiPerairanStatus.ApprovedByKabagHukum => "Verifikasi Izin Membangun Bangunan Instalasi di Perairan oleh Kabag Hukum",
                        PembangunanInstalasiPerairanStatus.ApprovedBySesdit => "Verifikasi Izin Membangun Bangunan Instalasi di Perairan oleh Sesdit",
                        PembangunanInstalasiPerairanStatus.ApprovedByDirjen => "Persetujuan Izin Membangun Bangunan Instalasi di Perairan oleh Dirjen",
                        _ => "Tugas Izin Membangun Bangunan Instalasi di Perairan"
                    };
                default:
                    return "Tugas Belum Ada Nama";
            }
        }

        private string GetUrl(PembangunanInstalasiPerairanTaskAssignedEvent nEvent)
        {
            var frontendUrl = configuration["FrontendHost"];
            var layananType = nEvent.LayananType;
            var number = nEvent.Number;

            return layananType switch
            {
                LayananType.PembangunanInstalasiPerairan => frontendUrl + "/layanan/pba/membangun-bangunan-instalasi-perairan?keywords=" + number,
                _ => frontendUrl
            };
        }

        private async Task<List<Employee>> GetEmployees(PembangunanInstalasiPerairanTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var permitId = nEvent.Id;
            var approvalStatus = nEvent.ApprovalStatus;

            switch (layananType)
            {
                case LayananType.PembangunanInstalasiPerairan:
                    var nextStatusPembangunanInstalasiPerairan = GetNextStatusByApprovalStatus((PembangunanInstalasiPerairanStatus)nextStatusNumber, approvalStatus);

                    return nextStatusPembangunanInstalasiPerairan switch
                    {
                        PembangunanInstalasiPerairanStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PembangunanInstalasiPerairanEvaluator, PembangunanInstalasiPerairan, long>(permitId),
                        PembangunanInstalasiPerairanStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PembangunanInstalasiPerairanCoordinator, null),
                        PembangunanInstalasiPerairanStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PembangunanInstalasiPerairanKasubdit, null),
                        PembangunanInstalasiPerairanStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PembangunanInstalasiPerairanDirektur, null),
                        PembangunanInstalasiPerairanStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        PembangunanInstalasiPerairanStatus.ApprovedBySesdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SesditHubla, null),
                        PembangunanInstalasiPerairanStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                default:
                    return [];
            }
        }

        private PembangunanInstalasiPerairanStatus GetNextStatusByApprovalStatus(PembangunanInstalasiPerairanStatus nextStatusPembangunanInstalasiPerairan, ApprovalStatus? approvalStatus)
        {
            if (approvalStatus == ApprovalStatus.Return)
            {
                switch (nextStatusPembangunanInstalasiPerairan)
                {
                    case PembangunanInstalasiPerairanStatus.ApprovedByKasubdit: nextStatusPembangunanInstalasiPerairan = PembangunanInstalasiPerairanStatus.ApprovedByEvaluator; break;
                    case PembangunanInstalasiPerairanStatus.ApprovedByDirektur: nextStatusPembangunanInstalasiPerairan = PembangunanInstalasiPerairanStatus.ApprovedByCoordinator; break;
                    case PembangunanInstalasiPerairanStatus.ApprovedByKabagHukum: nextStatusPembangunanInstalasiPerairan = PembangunanInstalasiPerairanStatus.ApprovedByKasubdit; break;
                    case PembangunanInstalasiPerairanStatus.ApprovedBySesdit: nextStatusPembangunanInstalasiPerairan = PembangunanInstalasiPerairanStatus.ApprovedByEvaluator; break;
                    case PembangunanInstalasiPerairanStatus.ApprovedByDirjen: nextStatusPembangunanInstalasiPerairan = PembangunanInstalasiPerairanStatus.ApprovedByEvaluator; break;
                }
            }

            return nextStatusPembangunanInstalasiPerairan;
        }

    }
}
