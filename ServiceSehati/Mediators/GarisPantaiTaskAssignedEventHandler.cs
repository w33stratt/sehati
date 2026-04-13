using MassTransit.Initializers;
using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Layanan;
using Model.Layanan.PemanfaatanGarisPantai;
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
    public class GarisPantaiTaskAssignedEventHandler : INotificationHandler<GarisPantaiTaskAssignedEvent>
    {
        private readonly EmployeeController employeeController;
        private readonly IConfiguration configuration;
        private readonly ILayananNotificationService layananNotificationService;

        public GarisPantaiTaskAssignedEventHandler(
            EmployeeController employeeController,
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
            )
        {
            this.employeeController = employeeController;
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public async Task Handle(GarisPantaiTaskAssignedEvent nEvent, CancellationToken cancellationToken)
        {
            var taskName = GetName(nEvent);
            var taskUrl = GetUrl(nEvent);
            var taskEmployees = await GetEmployees(nEvent);

            if (taskEmployees.Count == 0)
                return;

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

        private string GetName(GarisPantaiTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var approvalStatus = nEvent.ApprovalStatus;
            var nextStatusNumber = nEvent.NextStatusNumber;

            if (approvalStatus.HasValue && approvalStatus.Value == ApprovalStatus.Return)
                nextStatusNumber = GetReturnStatusNumber(layananType, nextStatusNumber);

            switch (layananType)
            {
                case LayananType.PemanfaatanGarisPantai:
                    var pemanfaatanGarisPantaiNextStatus = (PemanfaatanGarisPantaiStatus)nextStatusNumber;
                    return pemanfaatanGarisPantaiNextStatus switch
                    {
                        PemanfaatanGarisPantaiStatus.VerifiedByPortAuthority => "Verifikasi Pemanfaatan Garis Pantai oleh Penyelenggara Pelabuhan",
                        PemanfaatanGarisPantaiStatus.ApprovedByEvaluator => "Evaluasi Pemanfaatan Garis Pantai",
                        PemanfaatanGarisPantaiStatus.ApprovedByCoordinator => "Verifikasi Pemanfaatan Garis Pantai oleh Koordinator",
                        PemanfaatanGarisPantaiStatus.ApprovedByKasubdit => "Verifikasi Pemanfaatan Garis Pantai oleh Kasubdit",
                        PemanfaatanGarisPantaiStatus.ApprovedByDirektur => "Verifikasi Pemanfaatan Garis Pantai oleh Direktur",
                        PemanfaatanGarisPantaiStatus.ApprovedByKabagHukum => "Verifikasi Pemanfaatan Garis Pantai oleh Kabag Hukum",
                        PemanfaatanGarisPantaiStatus.ApprovedByDirjen => "Persetujuan Pemanfaatan Garis Pantai oleh Dirjen",
                        _ => "Tugas Pemanfaatan Garis Pantai"
                    };
                default:
                    return "Tugas Belum Ada Nama";
            }
        }

        private string GetUrl(GarisPantaiTaskAssignedEvent nEvent)
        {
            var frontendUrl = configuration["FrontendHost"];
            var layananType = nEvent.LayananType;
            var number = nEvent.Number;

            return layananType switch
            {
                LayananType.PemanfaatanGarisPantai => frontendUrl + "/layanan/garis-pantai/pemanfaatan?keywords=" + number,
                _ => frontendUrl
            };
        }

        private async Task<List<Employee>> GetEmployees(GarisPantaiTaskAssignedEvent nEvent)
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
                case LayananType.PemanfaatanGarisPantai:
                    var pemanfaatanGarisPantaiNextStatus = (PemanfaatanGarisPantaiStatus)nextStatusNumber;
                    return pemanfaatanGarisPantaiNextStatus switch
                    {
                        PemanfaatanGarisPantaiStatus.VerifiedByPortAuthority => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        PemanfaatanGarisPantaiStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PemanfaatanGarisPantaiEvaluator, PemanfaatanGarisPantai, long>(nEvent.Id),
                        PemanfaatanGarisPantaiStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PemanfaatanGarisPantaiCoordinator, null),
                        PemanfaatanGarisPantaiStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PemanfaatanGarisPantaiKasubdit, null),
                        PemanfaatanGarisPantaiStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PemanfaatanGarisPantaiDirektur, null),
                        PemanfaatanGarisPantaiStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        PemanfaatanGarisPantaiStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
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
                case LayananType.PemanfaatanGarisPantai:
                    var pemanfaatanGarisPantaiNextStatus = (PemanfaatanGarisPantaiStatus)nextStatusNumber;
                    return pemanfaatanGarisPantaiNextStatus switch
                    {
                        PemanfaatanGarisPantaiStatus.ApprovedByCoordinator => (int)PemanfaatanGarisPantaiStatus.VerifiedByPortAuthority,
                        PemanfaatanGarisPantaiStatus.ApprovedByKasubdit => (int)PemanfaatanGarisPantaiStatus.ApprovedByEvaluator,
                        PemanfaatanGarisPantaiStatus.ApprovedByDirektur => (int)PemanfaatanGarisPantaiStatus.ApprovedByCoordinator,
                        PemanfaatanGarisPantaiStatus.ApprovedByKabagHukum => (int)PemanfaatanGarisPantaiStatus.ApprovedByKasubdit,
                        PemanfaatanGarisPantaiStatus.ApprovedByDirjen => (int)PemanfaatanGarisPantaiStatus.ApprovedByEvaluator,
                        PemanfaatanGarisPantaiStatus.Finished => (int)PemanfaatanGarisPantaiStatus.ApprovedByKabagHukum,
                        _ => -1
                    };
                default:
                    return -1;
            }
        }
    }
}
