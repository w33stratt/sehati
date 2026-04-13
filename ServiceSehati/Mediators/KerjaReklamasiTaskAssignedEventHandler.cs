using MassTransit.Initializers;
using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Layanan;
using Model.Layanan.KerjaReklamasi;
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
    public class KerjaReklamasiTaskAssignedEventHandler : INotificationHandler<KerjaReklamasiTaskAssignedEvent>
    {
        private readonly EmployeeController employeeController;
        private readonly IConfiguration configuration;
        private readonly ILayananNotificationService layananNotificationService;

        public KerjaReklamasiTaskAssignedEventHandler(
            EmployeeController employeeController,
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
            )
        {
            this.employeeController = employeeController;
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public async Task Handle(KerjaReklamasiTaskAssignedEvent nEvent, CancellationToken cancellationToken)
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

        private string GetName(KerjaReklamasiTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var approvalStatus = nEvent.ApprovalStatus;
            var nextStatusKerjaReklamasi = GetNextStatusByApprovalStatus((KerjaReklamasiStatus)nextStatusNumber, approvalStatus);

            switch (layananType)
            {
                case LayananType.KerjaReklamasi:
                    return nextStatusKerjaReklamasi switch
                    {
                        KerjaReklamasiStatus.AuditDateAssigned => "Menentukan Tanggal Audit Persetujuan Pekerjaan Reklamasi",
                        KerjaReklamasiStatus.ApprovedByEvaluator => "Evaluasi Persetujuan Pekerjaan Reklamasi",
                        KerjaReklamasiStatus.ApprovedByCoordinator => "Verifikasi Persetujuan Pekerjaan Reklamasi oleh Koordinator",
                        KerjaReklamasiStatus.ApprovedByKasubdit => "Verifikasi Persetujuan Pekerjaan Reklamasi oleh Kasubdit",
                        KerjaReklamasiStatus.ApprovedByDirektur => "Verifikasi Persetujuan Pekerjaan Reklamasi oleh Direktur",
                        KerjaReklamasiStatus.ApprovedByKabagHukum => "Verifikasi Persetujuan Pekerjaan Reklamasi oleh Kabag Hukum",
                        KerjaReklamasiStatus.ApprovedBySesdit => "Verifikasi Persetujuan Pekerjaan Reklamasi oleh Sesdit",
                        KerjaReklamasiStatus.ApprovedByDirjen => "Persetujuan Persetujuan Pekerjaan Reklamasi oleh Dirjen",
                        _ => "Tugas Persetujuan Pekerjaan Reklamasi"
                    };
                case LayananType.PerpanjanganKerjaReklamasi:
                    return nextStatusKerjaReklamasi switch
                    {
                        KerjaReklamasiStatus.PerpanjanganAuditDateAssigned => "Menentukan Tanggal Audit Sertifikat Perpanjangan Kerja Reklamasi",
                        KerjaReklamasiStatus.PerpanjanganApprovedByEvaluator => "Evaluasi Sertifikat Perpanjangan Kerja Reklamasi",
                        KerjaReklamasiStatus.PerpanjanganApprovedByCoordinator => "Verifikasi Sertifikat Perpanjangan Kerja Reklamasi oleh Koordinator",
                        KerjaReklamasiStatus.PerpanjanganApprovedByKasubdit => "Verifikasi Sertifikat Perpanjangan Kerja Reklamasi oleh Kasubdit",
                        KerjaReklamasiStatus.PerpanjanganApprovedByDirektur => "Verifikasi Sertifikat Perpanjangan Kerja Reklamasi oleh Direktur",
                        KerjaReklamasiStatus.PerpanjanganApprovedByKabagHukum => "Verifikasi Sertifikat Perpanjangan Kerja Reklamasi oleh Kabag Hukum",
                        KerjaReklamasiStatus.PerpanjanganApprovedBySesdit => "Verifikasi Sertifikat Perpanjangan Kerja Reklamasi oleh Sesdit",
                        KerjaReklamasiStatus.PerpanjanganApprovedByDirjen => "Persetujuan Sertifikat Perpanjangan Kerja Reklamasi oleh Dirjen",
                        _ => "Tugas Sertifikat Perpanjangan Kerja Reklamasi"
                    };
                default:
                    return "Tugas Belum Ada Nama";
            }
        }

        private string GetUrl(KerjaReklamasiTaskAssignedEvent nEvent)
        {
            var frontendUrl = configuration["FrontendHost"];
            var layananType = nEvent.LayananType;
            var number = nEvent.Number;

            return layananType switch
            {
                LayananType.KerjaReklamasi => frontendUrl + "/layanan/keruk/kerja-reklamasi?keywords=" + number,
                LayananType.PerpanjanganKerjaReklamasi => frontendUrl + "/layanan/keruk/perpanjangan-kerja-reklamasi?keywords=" + number,
                _ => frontendUrl
            };
        }

        private async Task<List<Employee>> GetEmployees(KerjaReklamasiTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var permitId = nEvent.Id;
            var approvalStatus = nEvent.ApprovalStatus;
            var nextStatusKerjaReklamasi = GetNextStatusByApprovalStatus((KerjaReklamasiStatus)nextStatusNumber, approvalStatus);


            switch (layananType)
            {
                case LayananType.KerjaReklamasi:
                    return nextStatusKerjaReklamasi switch
                    {
                        KerjaReklamasiStatus.AuditDateAssigned => await employeeController.GetEvaluatorEmployeesByPermitAsync<KerjaReklamasiEvaluator, KerjaReklamasi, long>(permitId),
                        KerjaReklamasiStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<KerjaReklamasiEvaluator, KerjaReklamasi, long>(permitId),
                        KerjaReklamasiStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KerjaReklamasiCoordinator, null),
                        KerjaReklamasiStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KerjaReklamasiKasubdit, null),
                        KerjaReklamasiStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KerjaReklamasiDirektur, null),
                        KerjaReklamasiStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        KerjaReklamasiStatus.ApprovedBySesdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SesditHubla, null),
                        KerjaReklamasiStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                case LayananType.PerpanjanganKerjaReklamasi:
                    return nextStatusKerjaReklamasi switch
                    {
                        KerjaReklamasiStatus.PerpanjanganAuditDateAssigned => await employeeController.GetEvaluatorEmployeesByPermitAsync<KerjaReklamasiEvaluator, KerjaReklamasi, long>(permitId),
                        KerjaReklamasiStatus.PerpanjanganApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<KerjaReklamasiEvaluator, KerjaReklamasi, long>(permitId),
                        KerjaReklamasiStatus.PerpanjanganApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PerpanjanganKerjaReklamasiCoordinator, null),
                        KerjaReklamasiStatus.PerpanjanganApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PerpanjanganKerjaReklamasiKasubdit, null),
                        KerjaReklamasiStatus.PerpanjanganApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PerpanjanganKerjaReklamasiDirektur, null),
                        KerjaReklamasiStatus.PerpanjanganApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        KerjaReklamasiStatus.PerpanjanganApprovedBySesdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SesditHubla, null),
                        KerjaReklamasiStatus.PerpanjanganApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                default:
                    return [];
            }
        }

        private KerjaReklamasiStatus GetNextStatusByApprovalStatus(KerjaReklamasiStatus nextStatusKerjaReklamasi, ApprovalStatus? approvalStatus)
        {
            if (approvalStatus == ApprovalStatus.Return)
            {
                switch (nextStatusKerjaReklamasi)
                {
                    case KerjaReklamasiStatus.ApprovedByKasubdit: nextStatusKerjaReklamasi = KerjaReklamasiStatus.ApprovedByEvaluator; break;
                    case KerjaReklamasiStatus.ApprovedByDirektur: nextStatusKerjaReklamasi = KerjaReklamasiStatus.ApprovedByCoordinator; break;
                    case KerjaReklamasiStatus.ApprovedByKabagHukum: nextStatusKerjaReklamasi = KerjaReklamasiStatus.ApprovedByKasubdit; break;
                    case KerjaReklamasiStatus.ApprovedBySesdit: nextStatusKerjaReklamasi = KerjaReklamasiStatus.ApprovedByEvaluator; break;
                    case KerjaReklamasiStatus.ApprovedByDirjen: nextStatusKerjaReklamasi = KerjaReklamasiStatus.ApprovedByEvaluator; break;

                    case KerjaReklamasiStatus.PerpanjanganApprovedByKasubdit: nextStatusKerjaReklamasi = KerjaReklamasiStatus.PerpanjanganApprovedByEvaluator; break;
                    case KerjaReklamasiStatus.PerpanjanganApprovedByDirektur: nextStatusKerjaReklamasi = KerjaReklamasiStatus.PerpanjanganApprovedByCoordinator; break;
                    case KerjaReklamasiStatus.PerpanjanganApprovedByKabagHukum: nextStatusKerjaReklamasi = KerjaReklamasiStatus.PerpanjanganApprovedByKasubdit; break;
                    case KerjaReklamasiStatus.PerpanjanganApprovedBySesdit: nextStatusKerjaReklamasi = KerjaReklamasiStatus.PerpanjanganApprovedByEvaluator; break;
                    case KerjaReklamasiStatus.PerpanjanganApprovedByDirjen: nextStatusKerjaReklamasi = KerjaReklamasiStatus.PerpanjanganApprovedByEvaluator; break;
                }
            }

            return nextStatusKerjaReklamasi;
        }

    }
}
