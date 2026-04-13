using MassTransit.Initializers;
using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Layanan;
using Model.Layanan.KerjaKerukReklamasi;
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
    public class KerjaKerukReklamasiTaskAssignedEventHandler : INotificationHandler<KerjaKerukReklamasiTaskAssignedEvent>
    {
        private readonly EmployeeController employeeController;
        private readonly IConfiguration configuration;
        private readonly ILayananNotificationService layananNotificationService;

        public KerjaKerukReklamasiTaskAssignedEventHandler(
            EmployeeController employeeController,
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
            )
        {
            this.employeeController = employeeController;
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public async Task Handle(KerjaKerukReklamasiTaskAssignedEvent nEvent, CancellationToken cancellationToken)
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

        private string GetName(KerjaKerukReklamasiTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var approvalStatus = nEvent.ApprovalStatus;
            var nextStatusKerjaKerukReklamasi = GetNextStatusByApprovalStatus((KerjaKerukReklamasiStatus)nextStatusNumber, approvalStatus);

            switch (layananType)
            {
                case LayananType.KerjaKerukReklamasi:
                    return nextStatusKerjaKerukReklamasi switch
                    {
                        KerjaKerukReklamasiStatus.AuditDateAssigned => "Menentukan Tanggal Audit Persetujuan Pekerjaan Pengerukan dan Reklamasi",
                        KerjaKerukReklamasiStatus.ApprovedByEvaluator => "Evaluasi Persetujuan Pekerjaan Pengerukan dan Reklamasi",
                        KerjaKerukReklamasiStatus.ApprovedByCoordinator => "Verifikasi Persetujuan Pekerjaan Pengerukan dan Reklamasi oleh Koordinator",
                        KerjaKerukReklamasiStatus.ApprovedByKasubdit => "Verifikasi Persetujuan Pekerjaan Pengerukan dan Reklamasi oleh Kasubdit",
                        KerjaKerukReklamasiStatus.ApprovedByDirektur => "Verifikasi Persetujuan Pekerjaan Pengerukan dan Reklamasi oleh Direktur",
                        KerjaKerukReklamasiStatus.ApprovedByKabagHukum => "Verifikasi Persetujuan Pekerjaan Pengerukan dan Reklamasi oleh Kabag Hukum",
                        KerjaKerukReklamasiStatus.ApprovedBySesdit => "Verifikasi Persetujuan Pekerjaan Pengerukan dan Reklamasi oleh Sesdit",
                        KerjaKerukReklamasiStatus.ApprovedByDirjen => "Persetujuan Persetujuan Pekerjaan Pengerukan dan Reklamasi oleh Dirjen",
                        _ => "Tugas Persetujuan Pekerjaan Pengerukan dan Reklamasi"
                    };
                case LayananType.PerpanjanganKerjaKerukReklamasi:
                    return nextStatusKerjaKerukReklamasi switch
                    {
                        KerjaKerukReklamasiStatus.PerpanjanganAuditDateAssigned => "Menentukan Tanggal Audit Sertifikat Perpanjangan Kerja Keruk dan Reklamasi",
                        KerjaKerukReklamasiStatus.PerpanjanganApprovedByEvaluator => "Evaluasi Sertifikat Perpanjangan Kerja Keruk dan Reklamasi",
                        KerjaKerukReklamasiStatus.PerpanjanganApprovedByCoordinator => "Verifikasi Sertifikat Perpanjangan Kerja Keruk dan Reklamasi oleh Koordinator",
                        KerjaKerukReklamasiStatus.PerpanjanganApprovedByKasubdit => "Verifikasi Sertifikat Perpanjangan Kerja Keruk dan Reklamasi oleh Kasubdit",
                        KerjaKerukReklamasiStatus.PerpanjanganApprovedByDirektur => "Verifikasi Sertifikat Perpanjangan Kerja Keruk dan Reklamasi oleh Direktur",
                        KerjaKerukReklamasiStatus.PerpanjanganApprovedByKabagHukum => "Verifikasi Sertifikat Perpanjangan Kerja Keruk dan Reklamasi oleh Kabag Hukum",
                        KerjaKerukReklamasiStatus.PerpanjanganApprovedBySesdit => "Verifikasi Sertifikat Perpanjangan Kerja Keruk dan Reklamasi oleh Sesdit",
                        KerjaKerukReklamasiStatus.PerpanjanganApprovedByDirjen => "Persetujuan Sertifikat Perpanjangan Kerja Keruk dan Reklamasi oleh Dirjen",
                        _ => "Tugas Sertifikat Perpanjangan Kerja Keruk dan Reklamasi"
                    };
                default:
                    return "Tugas Belum Ada Nama";
            }
        }

        private string GetUrl(KerjaKerukReklamasiTaskAssignedEvent nEvent)
        {
            var frontendUrl = configuration["FrontendHost"];
            var layananType = nEvent.LayananType;
            var number = nEvent.Number;

            return layananType switch
            {
                LayananType.KerjaKerukReklamasi => frontendUrl + "/layanan/keruk/keruk-dan-reklamasi?keywords=" + number,
                LayananType.PerpanjanganKerjaKerukReklamasi => frontendUrl + "/layanan/keruk/perpanjangan-keruk-dan-reklamasi?keywords=" + number,
                _ => frontendUrl
            };
        }

        private async Task<List<Employee>> GetEmployees(KerjaKerukReklamasiTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var nextStatusNumber = nEvent.NextStatusNumber;
            var permitId = nEvent.Id;
            var approvalStatus = nEvent.ApprovalStatus;
            var nextStatusKerjaKerukReklamasi = GetNextStatusByApprovalStatus((KerjaKerukReklamasiStatus)nextStatusNumber, approvalStatus);



            switch (layananType)
            {
                case LayananType.KerjaKerukReklamasi:
                    return nextStatusKerjaKerukReklamasi switch
                    {
                        KerjaKerukReklamasiStatus.AuditDateAssigned => await employeeController.GetEvaluatorEmployeesByPermitAsync<KerjaKerukReklamasiEvaluator, KerjaKerukReklamasi, long>(permitId),
                        KerjaKerukReklamasiStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<KerjaKerukReklamasiEvaluator, KerjaKerukReklamasi, long>(permitId),
                        KerjaKerukReklamasiStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KerjaKerukReklamasiCoordinator, null),
                        KerjaKerukReklamasiStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KerjaKerukReklamasiKasubdit, null),
                        KerjaKerukReklamasiStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KerjaKerukReklamasiDirektur, null),
                        KerjaKerukReklamasiStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        KerjaKerukReklamasiStatus.ApprovedBySesdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SesditHubla, null),
                        KerjaKerukReklamasiStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                case LayananType.PerpanjanganKerjaKerukReklamasi:
                    return nextStatusKerjaKerukReklamasi switch
                    {
                        KerjaKerukReklamasiStatus.PerpanjanganAuditDateAssigned => await employeeController.GetEvaluatorEmployeesByPermitAsync<KerjaKerukReklamasiEvaluator, KerjaKerukReklamasi, long>(permitId),
                        KerjaKerukReklamasiStatus.PerpanjanganApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<KerjaKerukReklamasiEvaluator, KerjaKerukReklamasi, long>(permitId),
                        KerjaKerukReklamasiStatus.PerpanjanganApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PerpanjanganKerjaKerukReklamasiCoordinator, null),
                        KerjaKerukReklamasiStatus.PerpanjanganApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PerpanjanganKerjaKerukReklamasiKasubdit, null),
                        KerjaKerukReklamasiStatus.PerpanjanganApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PerpanjanganKerjaKerukReklamasiDirektur, null),
                        KerjaKerukReklamasiStatus.PerpanjanganApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        KerjaKerukReklamasiStatus.PerpanjanganApprovedBySesdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SesditHubla, null),
                        KerjaKerukReklamasiStatus.PerpanjanganApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                default:
                    return [];
            }
        }

        private KerjaKerukReklamasiStatus GetNextStatusByApprovalStatus(KerjaKerukReklamasiStatus nextStatusKerjaKerukReklamasi, ApprovalStatus? approvalStatus)
        {
            if (approvalStatus == ApprovalStatus.Return)
            {
                switch (nextStatusKerjaKerukReklamasi)
                {
                    case KerjaKerukReklamasiStatus.ApprovedByKasubdit: nextStatusKerjaKerukReklamasi = KerjaKerukReklamasiStatus.ApprovedByEvaluator; break;
                    case KerjaKerukReklamasiStatus.ApprovedByDirektur: nextStatusKerjaKerukReklamasi = KerjaKerukReklamasiStatus.ApprovedByCoordinator; break;
                    case KerjaKerukReklamasiStatus.ApprovedByKabagHukum: nextStatusKerjaKerukReklamasi = KerjaKerukReklamasiStatus.ApprovedByKasubdit; break;
                    case KerjaKerukReklamasiStatus.ApprovedBySesdit: nextStatusKerjaKerukReklamasi = KerjaKerukReklamasiStatus.ApprovedByEvaluator; break;
                    case KerjaKerukReklamasiStatus.ApprovedByDirjen: nextStatusKerjaKerukReklamasi = KerjaKerukReklamasiStatus.ApprovedByEvaluator; break;

                    case KerjaKerukReklamasiStatus.PerpanjanganApprovedByKasubdit: nextStatusKerjaKerukReklamasi = KerjaKerukReklamasiStatus.PerpanjanganApprovedByEvaluator; break;
                    case KerjaKerukReklamasiStatus.PerpanjanganApprovedByDirektur: nextStatusKerjaKerukReklamasi = KerjaKerukReklamasiStatus.PerpanjanganApprovedByCoordinator; break;
                    case KerjaKerukReklamasiStatus.PerpanjanganApprovedByKabagHukum: nextStatusKerjaKerukReklamasi = KerjaKerukReklamasiStatus.PerpanjanganApprovedByKasubdit; break;
                    case KerjaKerukReklamasiStatus.PerpanjanganApprovedBySesdit: nextStatusKerjaKerukReklamasi = KerjaKerukReklamasiStatus.PerpanjanganApprovedByEvaluator; break;
                    case KerjaKerukReklamasiStatus.PerpanjanganApprovedByDirjen: nextStatusKerjaKerukReklamasi = KerjaKerukReklamasiStatus.PerpanjanganApprovedByEvaluator; break;
                }
            }

            return nextStatusKerjaKerukReklamasi;
        }

    }
}
