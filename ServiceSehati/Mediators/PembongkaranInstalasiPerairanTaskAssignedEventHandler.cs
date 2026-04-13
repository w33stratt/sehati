using MassTransit.Initializers;
using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Layanan;
using Model.Layanan.PembongkaranInstalasiPerairan;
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
    public class PembongkaranInstalasiPerairanTaskAssignedEventHandler : INotificationHandler<PembongkaranInstalasiPerairanTaskAssignedEvent>
    {
        private readonly EmployeeController employeeController;
        private readonly IConfiguration configuration;
        private readonly ILayananNotificationService layananNotificationService;

        public PembongkaranInstalasiPerairanTaskAssignedEventHandler(
            EmployeeController employeeController,
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
            )
        {
            this.employeeController = employeeController;
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public async Task Handle(PembongkaranInstalasiPerairanTaskAssignedEvent nEvent, CancellationToken cancellationToken)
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

        private string GetName(PembongkaranInstalasiPerairanTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var approvalStatus = nEvent.ApprovalStatus;

            switch (layananType)
            {
                case LayananType.PembongkaranInstalasiPerairan:
                    var nextStatusPembongkaranInstalasiPerairan = GetNextStatusByApprovalStatus((PembongkaranInstalasiPerairanStatus)nextStatusNumber, approvalStatus);
                    return nextStatusPembongkaranInstalasiPerairan switch
                    {
                        PembongkaranInstalasiPerairanStatus.ApprovedByEvaluator => "Evaluasi Izin Membongkar Bangunan dan/atau Instalasi",
                        PembongkaranInstalasiPerairanStatus.ApprovedByCoordinator => "Verifikasi Izin Membongkar Bangunan dan/atau Instalasi oleh Koordinator",
                        PembongkaranInstalasiPerairanStatus.ApprovedByKasubdit => "Verifikasi Izin Membongkar Bangunan dan/atau Instalasi oleh Kasubdit",
                        PembongkaranInstalasiPerairanStatus.ApprovedByDirektur => "Verifikasi Izin Membongkar Bangunan dan/atau Instalasi oleh Direktur",
                        PembongkaranInstalasiPerairanStatus.ApprovedByKabagHukum => "Verifikasi Izin Membongkar Bangunan dan/atau Instalasi oleh Kabag Hukum",
                        PembongkaranInstalasiPerairanStatus.ApprovedBySesdit => "Verifikasi Izin Membongkar Bangunan dan/atau Instalasi oleh Sesdit",
                        PembongkaranInstalasiPerairanStatus.ApprovedByDirjen => "Persetujuan Izin Membongkar Bangunan dan/atau Instalasi oleh Dirjen",
                        _ => "Tugas Izin Membongkar Bangunan dan/atau Instalasi"
                    };
                default:
                    return "Tugas Belum Ada Nama";
            }
        }

        private string GetUrl(PembongkaranInstalasiPerairanTaskAssignedEvent nEvent)
        {
            var frontendUrl = configuration["FrontendHost"];
            var layananType = nEvent.LayananType;
            var number = nEvent.Number;

            return layananType switch
            {
                LayananType.PembongkaranInstalasiPerairan => frontendUrl + "/layanan/pba/pembongkaran-instalasi-perairan?keywords=" + number,
                _ => frontendUrl
            };
        }

        private async Task<List<Employee>> GetEmployees(PembongkaranInstalasiPerairanTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var permitId = nEvent.Id;
            var approvalStatus = nEvent.ApprovalStatus;

            switch (layananType)
            {
                case LayananType.PembongkaranInstalasiPerairan:
                    var nextStatusPembongkaranInstalasiPerairan = GetNextStatusByApprovalStatus((PembongkaranInstalasiPerairanStatus)nextStatusNumber, approvalStatus);

                    return nextStatusPembongkaranInstalasiPerairan switch
                    {
                        PembongkaranInstalasiPerairanStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PembongkaranInstalasiPerairanEvaluator, PembongkaranInstalasiPerairan, long>(permitId),
                        PembongkaranInstalasiPerairanStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PembongkaranInstalasiPerairanCoordinator, null),
                        PembongkaranInstalasiPerairanStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PembongkaranInstalasiPerairanKasubdit, null),
                        PembongkaranInstalasiPerairanStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PembongkaranInstalasiPerairanDirektur, null),
                        PembongkaranInstalasiPerairanStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        PembongkaranInstalasiPerairanStatus.ApprovedBySesdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SesditHubla, null),
                        PembongkaranInstalasiPerairanStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                default:
                    return [];
            }
        }

        private PembongkaranInstalasiPerairanStatus GetNextStatusByApprovalStatus(PembongkaranInstalasiPerairanStatus nextStatusPembongkaranInstalasiPerairan, ApprovalStatus? approvalStatus)
        {
            if (approvalStatus == ApprovalStatus.Return)
            {
                switch (nextStatusPembongkaranInstalasiPerairan)
                {
                    case PembongkaranInstalasiPerairanStatus.ApprovedByKasubdit: nextStatusPembongkaranInstalasiPerairan = PembongkaranInstalasiPerairanStatus.ApprovedByEvaluator; break;
                    case PembongkaranInstalasiPerairanStatus.ApprovedByDirektur: nextStatusPembongkaranInstalasiPerairan = PembongkaranInstalasiPerairanStatus.ApprovedByCoordinator; break;
                    case PembongkaranInstalasiPerairanStatus.ApprovedByKabagHukum: nextStatusPembongkaranInstalasiPerairan = PembongkaranInstalasiPerairanStatus.ApprovedByKasubdit; break;
                    case PembongkaranInstalasiPerairanStatus.ApprovedBySesdit: nextStatusPembongkaranInstalasiPerairan = PembongkaranInstalasiPerairanStatus.ApprovedByEvaluator; break;
                    case PembongkaranInstalasiPerairanStatus.ApprovedByDirjen: nextStatusPembongkaranInstalasiPerairan = PembongkaranInstalasiPerairanStatus.ApprovedByEvaluator; break;
                }
            }

            return nextStatusPembongkaranInstalasiPerairan;
        }

    }
}
