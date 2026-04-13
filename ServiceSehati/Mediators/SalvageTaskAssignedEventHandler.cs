using MassTransit.Initializers;
using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Layanan;
using Model.Layanan.Salvage;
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
    public class SalvageTaskAssignedEventHandler : INotificationHandler<SalvageTaskAssignedEvent>
    {
        private readonly EmployeeController employeeController;
        private readonly IConfiguration configuration;
        private readonly ILayananNotificationService layananNotificationService;

        public SalvageTaskAssignedEventHandler(
            EmployeeController employeeController,
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
            )
        {
            this.employeeController = employeeController;
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public async Task Handle(SalvageTaskAssignedEvent nEvent, CancellationToken cancellationToken)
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

        private string GetName(SalvageTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var approvalStatus = nEvent.ApprovalStatus;

            switch (layananType)
            {
                case LayananType.Salvage:
                    var nextStatusSalvage = GetNextStatusByApprovalStatus((SalvageStatus)nextStatusNumber, approvalStatus);
                    return nextStatusSalvage switch
                    {
                        SalvageStatus.ApprovedByEvaluator => "Evaluasi Sertifikat Standar Kegiatan Salvage dan/atau Pekerjaan Bawah Air",
                        SalvageStatus.ApprovedByCoordinator => "Verifikasi Sertifikat Standar Kegiatan Salvage dan/atau Pekerjaan Bawah Air oleh Koordinator",
                        SalvageStatus.ApprovedByKasubdit => "Verifikasi Sertifikat Standar Kegiatan Salvage dan/atau Pekerjaan Bawah Air oleh Kasubdit",
                        SalvageStatus.ApprovedByDirektur => "Persetujuan Sertifikat Standar Kegiatan Salvage dan/atau Pekerjaan Bawah Air oleh Direktur",
                        _ => "Tugas Sertifikat Standar Kegiatan Salvage dan/atau Pekerjaan Bawah Air"
                    };
                default:
                    return "Tugas Belum Ada Nama";
            }
        }

        private string GetUrl(SalvageTaskAssignedEvent nEvent)
        {
            var frontendUrl = configuration["FrontendHost"];
            var layananType = nEvent.LayananType;
            var number = nEvent.Number;

            return layananType switch
            {
                LayananType.Salvage => frontendUrl + "/layanan/pba/salvage?keywords=" + number,
                _ => frontendUrl
            };
        }

        private async Task<List<Employee>> GetEmployees(SalvageTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var permitId = nEvent.Id;
            var approvalStatus = nEvent.ApprovalStatus;

            switch (layananType)
            {
                case LayananType.Salvage:
                    var nextStatusSalvage = GetNextStatusByApprovalStatus((SalvageStatus)nextStatusNumber, approvalStatus);

                    return nextStatusSalvage switch
                    {
                        SalvageStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<SalvageEvaluator, Salvage, long>(permitId),
                        SalvageStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SalvageCoordinator, null),
                        SalvageStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SalvageKasubdit, null),
                        SalvageStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SalvageDirektur, null),
                        _ => []
                    };
                default:
                    return [];
            }
        }

        private SalvageStatus GetNextStatusByApprovalStatus(SalvageStatus nextStatusSalvage, ApprovalStatus? approvalStatus)
        {
            if (approvalStatus == ApprovalStatus.Return)
            {
                switch (nextStatusSalvage)
                {
                    case SalvageStatus.ApprovedByKasubdit: nextStatusSalvage = SalvageStatus.ApprovedByEvaluator; break;
                    case SalvageStatus.ApprovedByDirektur: nextStatusSalvage = SalvageStatus.ApprovedByCoordinator; break;
                }
            }

            return nextStatusSalvage;
        }

    }
}
