using MassTransit.Initializers;
using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Layanan;
using Model.Layanan.KerjaKeruk;
using Model.Notification;
using Model.Notification.Dto;
using ServiceSehati.Controllers;
using ServiceSehati.Services.Interfaces;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

// # keruk (notif)
namespace ServiceSehati.Mediators
{
    public class KerjaKerukTaskAssignedEventHandler : INotificationHandler<KerjaKerukTaskAssignedEvent>
    {
        private readonly EmployeeController employeeController;
        private readonly IConfiguration configuration;
        private readonly ILayananNotificationService layananNotificationService;

        public KerjaKerukTaskAssignedEventHandler(
            EmployeeController employeeController,
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
            )
        {
            this.employeeController = employeeController;
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public async Task Handle(KerjaKerukTaskAssignedEvent nEvent, CancellationToken cancellationToken)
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

        private string GetName(KerjaKerukTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var approvalStatus = nEvent.ApprovalStatus;
            var nextStatusKerjaKeruk = GetNextStatusByApprovalStatus((KerjaKerukStatus)nextStatusNumber, approvalStatus);

            switch (layananType)
            {
                case LayananType.KerjaKeruk:
                    return nextStatusKerjaKeruk switch
                    {
                        KerjaKerukStatus.AuditDateAssigned => "Menentukan Tanggal Audit Persetujuan Pekerjaan Pengerukan",
                        KerjaKerukStatus.ApprovedByEvaluator => "Evaluasi Persetujuan Pekerjaan Pengerukan",
                        KerjaKerukStatus.ApprovedByCoordinator => "Verifikasi Persetujuan Pekerjaan Pengerukan oleh Koordinator",
                        KerjaKerukStatus.ApprovedByKasubdit => "Verifikasi Persetujuan Pekerjaan Pengerukan oleh Kasubdit",
                        KerjaKerukStatus.ApprovedByDirektur => "Verifikasi Persetujuan Pekerjaan Pengerukan oleh Direktur",
                        KerjaKerukStatus.ApprovedByKabagHukum => "Verifikasi Persetujuan Pekerjaan Pengerukan oleh Kabag Hukum",
                        KerjaKerukStatus.ApprovedBySesdit => "Verifikasi Persetujuan Pekerjaan Pengerukan oleh Sesdit",
                        KerjaKerukStatus.ApprovedByDirjen => "Persetujuan Persetujuan Pekerjaan Pengerukan oleh Dirjen",
                        _ => "Tugas Persetujuan Pekerjaan Pengerukan"
                    };
                case LayananType.PerpanjanganKerjaKeruk:
                    return nextStatusKerjaKeruk switch
                    {
                        KerjaKerukStatus.PerpanjanganAuditDateAssigned => "Menentukan Tanggal Audit Sertifikat Perpanjangan Kerja Keruk",
                        KerjaKerukStatus.PerpanjanganApprovedByEvaluator => "Evaluasi Sertifikat Perpanjangan Kerja Keruk",
                        KerjaKerukStatus.PerpanjanganApprovedByCoordinator => "Verifikasi Sertifikat Perpanjangan Kerja Keruk oleh Koordinator",
                        KerjaKerukStatus.PerpanjanganApprovedByKasubdit => "Verifikasi Sertifikat Perpanjangan Kerja Keruk oleh Kasubdit",
                        KerjaKerukStatus.PerpanjanganApprovedByDirektur => "Verifikasi Sertifikat Perpanjangan Kerja Keruk oleh Direktur",
                        KerjaKerukStatus.PerpanjanganApprovedByKabagHukum => "Verifikasi Sertifikat Perpanjangan Kerja Keruk oleh Kabag Hukum",
                        KerjaKerukStatus.PerpanjanganApprovedBySesdit => "Verifikasi Sertifikat Perpanjangan Kerja Keruk oleh Sesdit",
                        KerjaKerukStatus.PerpanjanganApprovedByDirjen => "Persetujuan Sertifikat Perpanjangan Kerja Keruk oleh Dirjen",
                        _ => "Tugas Sertifikat Perpanjangan Kerja Keruk"
                    };
                default:
                    return "Tugas Belum Ada Nama";
            }
        }

        private string GetUrl(KerjaKerukTaskAssignedEvent nEvent)
        {
            var frontendUrl = configuration["FrontendHost"];
            var layananType = nEvent.LayananType;
            var number = nEvent.Number;

            return layananType switch
            {
                LayananType.KerjaKeruk => frontendUrl + "/layanan/keruk/kerja-keruk?keywords=" + number,
                LayananType.PerpanjanganKerjaKeruk => frontendUrl + "/layanan/keruk/perpanjangan-kerja-keruk?keywords=" + number,
                _ => frontendUrl
            };
        }

        private async Task<List<Employee>> GetEmployees(KerjaKerukTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var permitId = nEvent.Id;
            var approvalStatus = nEvent.ApprovalStatus;
            var nextStatusKerjaKeruk = GetNextStatusByApprovalStatus((KerjaKerukStatus)nextStatusNumber, approvalStatus);

            switch (layananType)
            {
                case LayananType.KerjaKeruk:
                    return nextStatusKerjaKeruk switch
                    {
                        KerjaKerukStatus.AuditDateAssigned => await employeeController.GetEvaluatorEmployeesByPermitAsync<KerjaKerukEvaluator, KerjaKeruk, long>(permitId),
                        KerjaKerukStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<KerjaKerukEvaluator, KerjaKeruk, long>(permitId),
                        KerjaKerukStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KerjaKerukCoordinator, null),
                        KerjaKerukStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KerjaKerukKasubdit, null),
                        KerjaKerukStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KerjaKerukDirektur, null),
                        KerjaKerukStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        KerjaKerukStatus.ApprovedBySesdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SesditHubla, null),
                        KerjaKerukStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                case LayananType.PerpanjanganKerjaKeruk:
                    return nextStatusKerjaKeruk switch
                    {
                        KerjaKerukStatus.PerpanjanganAuditDateAssigned => await employeeController.GetEvaluatorEmployeesByPermitAsync<KerjaKerukEvaluator, KerjaKeruk, long>(permitId),
                        KerjaKerukStatus.PerpanjanganApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<KerjaKerukEvaluator, KerjaKeruk, long>(permitId),
                        KerjaKerukStatus.PerpanjanganApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PerpanjanganKerjaKerukCoordinator, null),
                        KerjaKerukStatus.PerpanjanganApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PerpanjanganKerjaKerukKasubdit, null),
                        KerjaKerukStatus.PerpanjanganApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PerpanjanganKerjaKerukDirektur, null),
                        KerjaKerukStatus.PerpanjanganApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        KerjaKerukStatus.PerpanjanganApprovedBySesdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SesditHubla, null),
                        KerjaKerukStatus.PerpanjanganApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                default:
                    return [];
            }
        }

        private KerjaKerukStatus GetNextStatusByApprovalStatus(KerjaKerukStatus nextStatusKerjaKeruk, ApprovalStatus? approvalStatus)
        {
            if (approvalStatus == ApprovalStatus.Return)
            {
                switch (nextStatusKerjaKeruk)
                {
                    case KerjaKerukStatus.ApprovedByKasubdit: nextStatusKerjaKeruk = KerjaKerukStatus.ApprovedByEvaluator; break;
                    case KerjaKerukStatus.ApprovedByDirektur: nextStatusKerjaKeruk = KerjaKerukStatus.ApprovedByCoordinator; break;
                    case KerjaKerukStatus.ApprovedByKabagHukum: nextStatusKerjaKeruk = KerjaKerukStatus.ApprovedByKasubdit; break;
                    case KerjaKerukStatus.ApprovedBySesdit: nextStatusKerjaKeruk = KerjaKerukStatus.ApprovedByEvaluator; break;
                    case KerjaKerukStatus.ApprovedByDirjen: nextStatusKerjaKeruk = KerjaKerukStatus.ApprovedByEvaluator; break;

                    case KerjaKerukStatus.PerpanjanganApprovedByKasubdit: nextStatusKerjaKeruk = KerjaKerukStatus.PerpanjanganApprovedByEvaluator; break;
                    case KerjaKerukStatus.PerpanjanganApprovedByDirektur: nextStatusKerjaKeruk = KerjaKerukStatus.PerpanjanganApprovedByCoordinator; break;
                    case KerjaKerukStatus.PerpanjanganApprovedByKabagHukum: nextStatusKerjaKeruk = KerjaKerukStatus.PerpanjanganApprovedByKasubdit; break;
                    case KerjaKerukStatus.PerpanjanganApprovedBySesdit: nextStatusKerjaKeruk = KerjaKerukStatus.PerpanjanganApprovedByEvaluator; break;
                    case KerjaKerukStatus.PerpanjanganApprovedByDirjen: nextStatusKerjaKeruk = KerjaKerukStatus.PerpanjanganApprovedByEvaluator; break;
                }
            }

            return nextStatusKerjaKeruk;
        }

    }
}
