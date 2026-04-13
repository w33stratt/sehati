using MassTransit.Initializers;
using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Layanan;
using Model.Layanan.TERSUS.Pembangunan;
using Model.Layanan.TERSUS.Pengembangan;
using Model.Layanan.TERSUS.Pengoperasian;
using Model.Layanan.TERSUS.Penyesuaian;
using Model.Layanan.TERSUS.PerpanjanganPembangunan;
using Model.Layanan.TERSUS.PerpanjanganPengembangan;
using Model.Layanan.TERSUS.PerpanjanganPengoperasian;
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
    public class TersusTaskAssignedEventHandler : INotificationHandler<TersusTaskAssignedEvent>
    {
        private readonly EmployeeController employeeController;
        private readonly IConfiguration configuration;
        private readonly ILayananNotificationService layananNotificationService;

        public TersusTaskAssignedEventHandler(
            EmployeeController employeeController,
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
        )
        {
            this.employeeController = employeeController;
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public async Task Handle(TersusTaskAssignedEvent nEvent, CancellationToken cancellationToken)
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

        private string GetName(TersusTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var approvalStatus = nEvent.ApprovalStatus;
            var nextStatusNumber = nEvent.NextStatusNumber;

            if (approvalStatus.HasValue && approvalStatus.Value == ApprovalStatus.Return)
                nextStatusNumber = GetReturnStatusNumber(layananType, nextStatusNumber);

            switch (layananType)
            {
                case LayananType.BaPembangunanTersus:
                    var baPembangunanTersusNextStatus = (BeritaAcaraPembangunanTersusStatus)nextStatusNumber;
                    return baPembangunanTersusNextStatus switch
                    {
                        BeritaAcaraPembangunanTersusStatus.AuditDateAssigned => "Penentuan Tanggal Audit Berita Acara Pembangunan Tersus",
                        BeritaAcaraPembangunanTersusStatus.VerifiedByPortAuthority => "Verifikasi Berita Acara Pembangunan Tersus",
                        BeritaAcaraPembangunanTersusStatus.VerifiedByNavigationDistrict => "Verifikasi Berita Acara Pembangunan Tersus",
                        BeritaAcaraPembangunanTersusStatus.Finished => "Persetujuan Berita Acara Pembangunan Tersus",
                        _ => "Tugas Berita Acara Pembangunan Tersus"
                    };
                case LayananType.BaPengembanganTersus:
                    var baPengembanganTersusNextStatus = (BeritaAcaraPengembanganTersusStatus)nextStatusNumber;
                    return baPengembanganTersusNextStatus switch
                    {
                        BeritaAcaraPengembanganTersusStatus.AuditDateAssigned => "Penentuan Tanggal Audit Berita Acara Pengembangan Tersus",
                        BeritaAcaraPengembanganTersusStatus.VerifiedByPortAuthority => "Verifikasi Berita Acara Pengembangan Tersus",
                        BeritaAcaraPengembanganTersusStatus.VerifiedByNavigationDistrict => "Verifikasi Berita Acara Pengembangan Tersus",
                        BeritaAcaraPengembanganTersusStatus.Finished => "Persetujuan Berita Acara Pengembangan Tersus",
                        _ => "Tugas Berita Acara Pengembangan Tersus"
                    };
                case LayananType.BaPengoperasianTersus:
                    var baPengoperasianTersusNextStatus = (BeritaAcaraPengoperasianTersusStatus)nextStatusNumber;
                    return baPengoperasianTersusNextStatus switch
                    {
                        BeritaAcaraPengoperasianTersusStatus.AuditDateAssigned => "Penentuan Tanggal Audit Berita Acara Pengoperasian Tersus",
                        BeritaAcaraPengoperasianTersusStatus.VerifiedByPortAuthority => "Verifikasi Berita Acara Pengoperasian Tersus",
                        BeritaAcaraPengoperasianTersusStatus.Finished => "Persetujuan Berita Acara Pengoperasian Tersus",
                        _ => "Tugas Berita Acara Pengoperasian Tersus"
                    };
                case LayananType.BaPerpanjanganPengoperasianTersus:
                    var baPerpanjanganPengoperasianTersusNextStatus = (BeritaAcaraPerpanjanganPengoperasianTersusStatus)nextStatusNumber;
                    return baPerpanjanganPengoperasianTersusNextStatus switch
                    {
                        BeritaAcaraPerpanjanganPengoperasianTersusStatus.AuditDateAssigned => "Penentuan Tanggal Audit Berita Acara Perpanjangan Pengoperasian Tersus",
                        BeritaAcaraPerpanjanganPengoperasianTersusStatus.VerifiedByPortAuthority => "Verifikasi Berita Acara Perpanjangan Pengoperasian Tersus",
                        BeritaAcaraPerpanjanganPengoperasianTersusStatus.Finished => "Persetujuan Berita Acara Perpanjangan Pengoperasian Tersus",
                        _ => "Tugas Berita Acara Perpanjangan Pengoperasian Tersus"
                    };
                case LayananType.BaPerpanjanganPembangunanTersus:
                    var baPerpanjanganPembangunanTersusNextStatus = (BeritaAcaraPerpanjanganPembangunanTersusStatus)nextStatusNumber;
                    return baPerpanjanganPembangunanTersusNextStatus switch
                    {
                        BeritaAcaraPerpanjanganPembangunanTersusStatus.AuditDateAssigned => "Penentuan Tanggal Audit Berita Acara Perpanjangan Pembangunan Tersus",
                        BeritaAcaraPerpanjanganPembangunanTersusStatus.VerifiedByPortAuthority => "Verifikasi Berita Acara Perpanjangan Pembangunan Tersus",
                        BeritaAcaraPerpanjanganPembangunanTersusStatus.VerifiedByNavigationDistrict => "Verifikasi Berita Acara Perpanjangan Pembangunan Tersus",
                        BeritaAcaraPerpanjanganPembangunanTersusStatus.Finished => "Persetujuan Berita Acara Perpanjangan Pembangunan Tersus",
                        _ => "Tugas Berita Acara Perpanjangan Pembangunan Tersus"
                    };
                case LayananType.BaPerpanjanganPengembanganTersus:
                    var baPerpanjanganPengembanganTersusNextStatus = (BeritaAcaraPerpanjanganPengembanganTersusStatus)nextStatusNumber;
                    return baPerpanjanganPengembanganTersusNextStatus switch
                    {
                        BeritaAcaraPerpanjanganPengembanganTersusStatus.AuditDateAssigned => "Penentuan Tanggal Audit Berita Acara Perpanjangan Pengembangan Tersus",
                        BeritaAcaraPerpanjanganPengembanganTersusStatus.VerifiedByPortAuthority => "Verifikasi Berita Acara Perpanjangan Pengembangan Tersus",
                        BeritaAcaraPerpanjanganPengembanganTersusStatus.VerifiedByNavigationDistrict => "Verifikasi Berita Acara Perpanjangan Pengembangan Tersus",
                        BeritaAcaraPerpanjanganPengembanganTersusStatus.Finished => "Persetujuan Berita Acara Perpanjangan Pengembangan Tersus",
                        _ => "Tugas Berita Acara Perpanjangan Pengembangan Tersus"
                    };
                case LayananType.BaPenyesuaianTersus:
                    var baPenyesuaianTersusNextStatus = (BeritaAcaraPenyesuaianTersusStatus)nextStatusNumber;
                    return baPenyesuaianTersusNextStatus switch
                    {
                        BeritaAcaraPenyesuaianTersusStatus.AuditDateAssigned => "Penentuan Tanggal Audit Berita Acara Penyesuaian Tersus",
                        BeritaAcaraPenyesuaianTersusStatus.VerifiedByPortAuthority => "Verifikasi Berita Acara Penyesuaian Tersus",
                        BeritaAcaraPenyesuaianTersusStatus.VerifiedByNavigationDistrict => "Verifikasi Berita Acara Penyesuaian Tersus",
                        BeritaAcaraPenyesuaianTersusStatus.Finished => "Persetujuan Berita Acara Penyesuaian Tersus",
                        _ => "Tugas Berita Acara Penyesuaian Tersus"
                    };
                case LayananType.PembangunanTersus:
                    var pembangunanTersusNextStatus = (PembangunanTersusStatus)nextStatusNumber;
                    return pembangunanTersusNextStatus switch
                    {
                        PembangunanTersusStatus.ApprovedByEvaluator => "Evaluasi Pembangunan Tersus",
                        PembangunanTersusStatus.ApprovedByCoordinator => "Verifikasi Pembangunan Tersus Oleh Koordinator",
                        PembangunanTersusStatus.ApprovedByKasubdit => "Verifikasi Pembangunan Tersus Oleh Kasubdit",
                        PembangunanTersusStatus.ApprovedByDirektur => "Verifikasi Pembangunan Tersus Oleh Direktur",
                        PembangunanTersusStatus.ApprovedByKabagHukum => "Verifikasi Pembangunan Tersus Oleh Kabag Hukum",
                        PembangunanTersusStatus.ApprovedByDirjen => "Persetujuan Pembangunan Tersus Oleh Dirjen",
                        _ => "Tugas Pembangunan Tersus"
                    };
                case LayananType.PengembanganTersus:
                    var pengembanganTersusNextStatus = (PengembanganTersusStatus)nextStatusNumber;
                    return pengembanganTersusNextStatus switch
                    {
                        PengembanganTersusStatus.ApprovedByEvaluator => "Evaluasi Pengembangan Tersus",
                        PengembanganTersusStatus.ApprovedByCoordinator => "Verifikasi Pengembangan Tersus Oleh Koordinator",
                        PengembanganTersusStatus.ApprovedByKasubdit => "Verifikasi Pengembangan Tersus Oleh Kasubdit",
                        PengembanganTersusStatus.ApprovedByDirektur => "Verifikasi Pengembangan Tersus Oleh Direktur",
                        PengembanganTersusStatus.ApprovedByKabagHukum => "Verifikasi Pengembangan Tersus Oleh Kabag Hukum",
                        PengembanganTersusStatus.ApprovedByDirjen => "Persetujuan Pengembangan Tersus Oleh Dirjen",
                        _ => "Tugas Pengembangan Tersus"
                    };
                case LayananType.PengoperasianTersus:
                    var pengoperasianTersusNextStatus = (PengoperasianTersusStatus)nextStatusNumber;
                    return pengoperasianTersusNextStatus switch
                    {
                        PengoperasianTersusStatus.ApprovedByEvaluator => "Evaluasi Pengoperasian Tersus",
                        PengoperasianTersusStatus.ApprovedByCoordinator => "Verifikasi Pengoperasian Tersus Oleh Koordinator",
                        PengoperasianTersusStatus.ApprovedByKasubdit => "Verifikasi Pengoperasian Tersus Oleh Kasubdit",                        
                        PengoperasianTersusStatus.ApprovedByKabagHukum => "Verifikasi Pengoperasian Tersus Oleh Kabag Hukum",
                        PengoperasianTersusStatus.ApprovedByDirektur => "Persetujuan Pengoperasian Tersus Oleh Direktur",
                        _ => "Tugas Pengoperasian Tersus"
                    };
                case LayananType.PerpanjanganPengoperasianTersus:
                    var perpanjanganPengoperasianTersusNextStatus = (PerpanjanganPengoperasianTersusStatus)nextStatusNumber;
                    return perpanjanganPengoperasianTersusNextStatus switch
                    {
                        PerpanjanganPengoperasianTersusStatus.ApprovedByEvaluator => "Evaluasi Perpanjangan Pengoperasian Tersus",
                        PerpanjanganPengoperasianTersusStatus.ApprovedByCoordinator => "Verifikasi Perpanjangan Pengoperasian Tersus Oleh Koordinator",
                        PerpanjanganPengoperasianTersusStatus.ApprovedByKasubdit => "Verifikasi Perpanjangan Pengoperasian Tersus Oleh Kasubdit",                        
                        PerpanjanganPengoperasianTersusStatus.ApprovedByKabagHukum => "Verifikasi Perpanjangan Pengoperasian Tersus Oleh Kabag Hukum",
                        PerpanjanganPengoperasianTersusStatus.ApprovedByDirektur => "Persetujuan Perpanjangan Pengoperasian Tersus Oleh Direktur",
                        _ => "Tugas Perpanjangan Pengoperasian Tersus"
                    };
                case LayananType.PerpanjanganPembangunanTersus:
                    var perpanjanganPembangunanTersusNextStatus = (PerpanjanganPembangunanTersusStatus)nextStatusNumber;
                    return perpanjanganPembangunanTersusNextStatus switch
                    {
                        PerpanjanganPembangunanTersusStatus.ApprovedByEvaluator => "Evaluasi Perpanjangan Pembangunan Tersus",
                        PerpanjanganPembangunanTersusStatus.ApprovedByCoordinator => "Verifikasi Perpanjangan Pembangunan Tersus Oleh Koordinator",
                        PerpanjanganPembangunanTersusStatus.ApprovedByKasubdit => "Verifikasi Perpanjangan Pembangunan Tersus Oleh Kasubdit",
                        PerpanjanganPembangunanTersusStatus.ApprovedByDirektur => "Verifikasi Perpanjangan Pembangunan Tersus Oleh Direktur",
                        PerpanjanganPembangunanTersusStatus.ApprovedByKabagHukum => "Verifikasi Perpanjangan Pembangunan Tersus Oleh Kabag Hukum",
                        PerpanjanganPembangunanTersusStatus.ApprovedByDirjen => "Persetujuan Perpanjangan Pembangunan Tersus Oleh Dirjen",
                        _ => "Tugas Perpanjangan Pembangunan Tersus"
                    };
                case LayananType.PerpanjanganPengembanganTersus:
                    var perpanjanganPengembanganTersusNextStatus = (PerpanjanganPengembanganTersusStatus)nextStatusNumber;
                    return perpanjanganPengembanganTersusNextStatus switch
                    {
                        PerpanjanganPengembanganTersusStatus.ApprovedByEvaluator => "Evaluasi Perpanjangan Pengembangan Tersus",
                        PerpanjanganPengembanganTersusStatus.ApprovedByCoordinator => "Verifikasi Perpanjangan Pengembangan Tersus Oleh Koordinator",
                        PerpanjanganPengembanganTersusStatus.ApprovedByKasubdit => "Verifikasi Perpanjangan Pengembangan Tersus Oleh Kasubdit",
                        PerpanjanganPengembanganTersusStatus.ApprovedByDirektur => "Verifikasi Perpanjangan Pengembangan Tersus Oleh Direktur",
                        PerpanjanganPengembanganTersusStatus.ApprovedByKabagHukum => "Verifikasi Perpanjangan Pengembangan Tersus Oleh Kabag Hukum",
                        PerpanjanganPengembanganTersusStatus.ApprovedByDirjen => "Persetujuan Perpanjangan Pengembangan Tersus Oleh Dirjen",
                        _ => "Tugas Perpanjangan Pengembangan Tersus"
                    };
                case LayananType.PenyesuaianTersus:
                    var penyesuaianTersusNextStatus = (PenyesuaianTersusStatus)nextStatusNumber;
                    return penyesuaianTersusNextStatus switch
                    {
                        PenyesuaianTersusStatus.ApprovedByEvaluator => "Evaluasi Penyesuaian Tersus",
                        PenyesuaianTersusStatus.ApprovedByCoordinator => "Verifikasi Penyesuaian Tersus Oleh Koordinator",
                        PenyesuaianTersusStatus.ApprovedByKasubdit => "Verifikasi Penyesuaian Tersus Oleh Kasubdit",
                        PenyesuaianTersusStatus.ApprovedByKabagHukum => "Verifikasi Penyesuaian Tersus Oleh Kabag Hukum",
                        PenyesuaianTersusStatus.ApprovedByDirektur => "Persetujuan Penyesuaian Tersus Oleh Direktur",                        
                        _ => "Tugas Penyesuaian Tersus"
                    };
                default:
                    return "Tugas Belum Ada Nama";
            }
        }

        private string GetUrl(TersusTaskAssignedEvent nEvent)
        {
            var frontendUrl = configuration["FrontendHost"];
            var layananType = nEvent.LayananType;
            var number = nEvent.Number;

            return layananType switch
            {
                LayananType.BaPembangunanTersus => frontendUrl + "/layanan/tersus/pembangunan/berita-acara?keywords=" + number,
                LayananType.BaPengembanganTersus => frontendUrl + "/layanan/tersus/pengembangan/berita-acara?keywords=" + number,
                LayananType.BaPengoperasianTersus => frontendUrl + "/layanan/tersus/pengoperasian/berita-acara?keywords=" + number,
                LayananType.BaPerpanjanganPengoperasianTersus => frontendUrl + "/layanan/tersus/perpanjangan/pengoperasian/berita-acara?keywords=" + number,
                LayananType.BaPerpanjanganPembangunanTersus => frontendUrl + "/layanan/tersus/perpanjangan/pembangunan/berita-acara?keywords=" + number,
                LayananType.BaPerpanjanganPengembanganTersus => frontendUrl + "/layanan/tersus/perpanjangan/pengembangan/berita-acara?keywords=" + number,
                LayananType.BaPenyesuaianTersus => frontendUrl + "/layanan/tersus/penyesuaian/berita-acara?keywords=" + number,
                LayananType.PembangunanTersus => frontendUrl + "/layanan/tersus/pembangunan/permit?keywords=" + number,
                LayananType.PengembanganTersus => frontendUrl + "/layanan/tersus/pengembangan/permit?keywords=" + number,
                LayananType.PengoperasianTersus => frontendUrl + "/layanan/tersus/pengoperasian/permit?keywords=" + number,
                LayananType.PerpanjanganPengoperasianTersus => frontendUrl + "/layanan/tersus/perpanjangan/pengoperasian/permit?keywords=" + number,
                LayananType.PerpanjanganPembangunanTersus => frontendUrl + "/layanan/tersus/perpanjangan/pembangunan/permit?keywords=" + number,
                LayananType.PerpanjanganPengembanganTersus => frontendUrl + "/layanan/tersus/perpanjangan/pengembangan/permit?keywords=" + number,
                LayananType.PenyesuaianTersus => frontendUrl + "/layanan/tersus/penyesuaian/permit?keywords=" + number,
                _ => frontendUrl
            };
        }

        private async Task<List<Employee>> GetEmployees(TersusTaskAssignedEvent nEvent)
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
                case LayananType.BaPembangunanTersus:
                    var baPembangunanTersusNextStatus = (BeritaAcaraPembangunanTersusStatus)nextStatusNumber;
                    return baPembangunanTersusNextStatus switch
                    {
                        BeritaAcaraPembangunanTersusStatus.AuditDateAssigned => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPembangunanTersusStatus.VerifiedByPortAuthority => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPembangunanTersusStatus.VerifiedByNavigationDistrict => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.NavigationDistrictHead, satkerCode),
                        BeritaAcaraPembangunanTersusStatus.Finished => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        _ => []
                    };
                case LayananType.BaPengembanganTersus:
                    var baPengembanganTersusNextStatus = (BeritaAcaraPengembanganTersusStatus)nextStatusNumber;
                    return baPengembanganTersusNextStatus switch
                    {
                        BeritaAcaraPengembanganTersusStatus.AuditDateAssigned => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPengembanganTersusStatus.VerifiedByPortAuthority => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPengembanganTersusStatus.VerifiedByNavigationDistrict => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.NavigationDistrictHead, satkerCode),
                        BeritaAcaraPengembanganTersusStatus.Finished => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        _ => []
                    };
                case LayananType.BaPengoperasianTersus:
                    var baPengoperasianTersusNextStatus = (BeritaAcaraPengoperasianTersusStatus)nextStatusNumber;
                    return baPengoperasianTersusNextStatus switch
                    {
                        BeritaAcaraPengoperasianTersusStatus.AuditDateAssigned => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPengoperasianTersusStatus.VerifiedByPortAuthority => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPengoperasianTersusStatus.Finished => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        _ => []
                    };
                case LayananType.BaPerpanjanganPengoperasianTersus:
                    var baPerpanjanganPengoperasianTersusNextStatus = (BeritaAcaraPerpanjanganPengoperasianTersusStatus)nextStatusNumber;
                    return baPerpanjanganPengoperasianTersusNextStatus switch
                    {
                        BeritaAcaraPerpanjanganPengoperasianTersusStatus.AuditDateAssigned => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPerpanjanganPengoperasianTersusStatus.VerifiedByPortAuthority => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPerpanjanganPengoperasianTersusStatus.Finished => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        _ => []
                    };
                case LayananType.BaPerpanjanganPembangunanTersus:
                    var baPerpanjanganPembangunanTersusNextStatus = (BeritaAcaraPerpanjanganPembangunanTersusStatus)nextStatusNumber;
                    return baPerpanjanganPembangunanTersusNextStatus switch
                    {
                        BeritaAcaraPerpanjanganPembangunanTersusStatus.AuditDateAssigned => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPerpanjanganPembangunanTersusStatus.VerifiedByPortAuthority => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPerpanjanganPembangunanTersusStatus.VerifiedByNavigationDistrict => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.NavigationDistrictHead, satkerCode),
                        BeritaAcaraPerpanjanganPembangunanTersusStatus.Finished => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        _ => []
                    };
                case LayananType.BaPerpanjanganPengembanganTersus:
                    var baPerpanjanganPengembanganTersusNextStatus = (BeritaAcaraPerpanjanganPengembanganTersusStatus)nextStatusNumber;
                    return baPerpanjanganPengembanganTersusNextStatus switch
                    {
                        BeritaAcaraPerpanjanganPengembanganTersusStatus.AuditDateAssigned => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPerpanjanganPengembanganTersusStatus.VerifiedByPortAuthority => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPerpanjanganPengembanganTersusStatus.VerifiedByNavigationDistrict => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.NavigationDistrictHead, satkerCode),
                        BeritaAcaraPerpanjanganPengembanganTersusStatus.Finished => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        _ => []
                    };
                case LayananType.BaPenyesuaianTersus:
                    var baPenyesuaianTersusNextStatus = (BeritaAcaraPenyesuaianTersusStatus)nextStatusNumber;
                    return baPenyesuaianTersusNextStatus switch
                    {
                        BeritaAcaraPenyesuaianTersusStatus.AuditDateAssigned => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPenyesuaianTersusStatus.VerifiedByPortAuthority => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPenyesuaianTersusStatus.VerifiedByNavigationDistrict => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.NavigationDistrictHead, satkerCode),
                        BeritaAcaraPenyesuaianTersusStatus.Finished => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        _ => []
                    };
                case LayananType.PembangunanTersus:
                    var pembangunanTersusNextStatus = (PembangunanTersusStatus)nextStatusNumber;
                    return pembangunanTersusNextStatus switch
                    {
                        PembangunanTersusStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PembangunanTersusEvaluator, PembangunanTersus, long>(nEvent.Id),
                        PembangunanTersusStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusKasi, null),
                        PembangunanTersusStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusKasubdit, null),
                        PembangunanTersusStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusDirektur, null),
                        PembangunanTersusStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        PembangunanTersusStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                case LayananType.PengembanganTersus:
                    var pengembanganTersusNextStatus = (PengembanganTersusStatus)nextStatusNumber;
                    return pengembanganTersusNextStatus switch
                    {
                        PengembanganTersusStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PengembanganTersusEvaluator, PengembanganTersus, long>(nEvent.Id),
                        PengembanganTersusStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusKasi, null),
                        PengembanganTersusStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusKasubdit, null),
                        PengembanganTersusStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusDirektur, null),
                        PengembanganTersusStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        PengembanganTersusStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                case LayananType.PengoperasianTersus:
                    var pengoperasianTersusNextStatus = (PengoperasianTersusStatus)nextStatusNumber;
                    return pengoperasianTersusNextStatus switch
                    {
                        PengoperasianTersusStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PengoperasianTersusEvaluator, PengoperasianTersus, long>(nEvent.Id),
                        PengoperasianTersusStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusKasi, null),
                        PengoperasianTersusStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusKasubdit, null),
                        PengoperasianTersusStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusDirektur, null),
                        PengoperasianTersusStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        _ => []
                    };
                case LayananType.PerpanjanganPengoperasianTersus:
                    var perpanjanganPengoperasianTersusNextStatus = (PerpanjanganPengoperasianTersusStatus)nextStatusNumber;
                    return perpanjanganPengoperasianTersusNextStatus switch
                    {
                        PerpanjanganPengoperasianTersusStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PerpanjanganPengoperasianTersusEvaluator, PerpanjanganPengoperasianTersus, long>(nEvent.Id),
                        PerpanjanganPengoperasianTersusStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusKasi, null),
                        PerpanjanganPengoperasianTersusStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusKasubdit, null),
                        PerpanjanganPengoperasianTersusStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusDirektur, null),
                        PerpanjanganPengoperasianTersusStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        _ => []
                    };
                case LayananType.PerpanjanganPembangunanTersus:
                    var perpanjanganPembangunanTersusNextStatus = (PerpanjanganPembangunanTersusStatus)nextStatusNumber;
                    return perpanjanganPembangunanTersusNextStatus switch
                    {
                        PerpanjanganPembangunanTersusStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PerpanjanganPembangunanTersusEvaluator, PerpanjanganPembangunanTersus, long>(nEvent.Id),
                        PerpanjanganPembangunanTersusStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusKasi, null),
                        PerpanjanganPembangunanTersusStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusKasubdit, null),
                        PerpanjanganPembangunanTersusStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusDirektur, null),
                        PerpanjanganPembangunanTersusStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        PerpanjanganPembangunanTersusStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                case LayananType.PerpanjanganPengembanganTersus:
                    var perpanjanganPengembanganTersusNextStatus = (PerpanjanganPengembanganTersusStatus)nextStatusNumber;
                    return perpanjanganPengembanganTersusNextStatus switch
                    {
                        PerpanjanganPengembanganTersusStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PerpanjanganPengoperasianTersusEvaluator, PerpanjanganPengoperasianTersus, long>(nEvent.Id),
                        PerpanjanganPengembanganTersusStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusKasi, null),
                        PerpanjanganPengembanganTersusStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusKasubdit, null),
                        PerpanjanganPengembanganTersusStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusDirektur, null),
                        PerpanjanganPengembanganTersusStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        PerpanjanganPengembanganTersusStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                case LayananType.PenyesuaianTersus:
                    var penyesuaianTersusNextStatus = (PenyesuaianTersusStatus)nextStatusNumber;
                    return penyesuaianTersusNextStatus switch
                    {
                        PenyesuaianTersusStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PenyesuaianTersusEvaluator, PenyesuaianTersus, long>(nEvent.Id),
                        PenyesuaianTersusStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusKasi, null),
                        PenyesuaianTersusStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusKasubdit, null),
                        PenyesuaianTersusStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TersusDirektur, null),
                        PenyesuaianTersusStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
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
                case LayananType.PembangunanTersus:
                    var pembangunanTersusNextStatus = (PembangunanTersusStatus)nextStatusNumber;
                    return pembangunanTersusNextStatus switch
                    {
                        PembangunanTersusStatus.ApprovedByKasubdit => (int)PembangunanTersusStatus.ApprovedByEvaluator,
                        PembangunanTersusStatus.ApprovedByDirektur => (int)PembangunanTersusStatus.ApprovedByEvaluator,
                        PembangunanTersusStatus.ApprovedByKabagHukum => (int)PembangunanTersusStatus.ApprovedByEvaluator,
                        PembangunanTersusStatus.ApprovedByDirjen => (int)PembangunanTersusStatus.ApprovedByEvaluator,
                        PembangunanTersusStatus.InvoiceGenerated => (int)PembangunanTersusStatus.ApprovedByDirektur,
                        _ => -1
                    };
                case LayananType.PengembanganTersus:
                    var pengembanganTersusNextStatus = (PengembanganTersusStatus)nextStatusNumber;
                    return pengembanganTersusNextStatus switch
                    {                            
                        PengembanganTersusStatus.ApprovedByKasubdit => (int)PengembanganTersusStatus.ApprovedByEvaluator,
                        PengembanganTersusStatus.ApprovedByDirektur => (int)PengembanganTersusStatus.ApprovedByEvaluator,
                        PengembanganTersusStatus.ApprovedByKabagHukum => (int)PengembanganTersusStatus.ApprovedByEvaluator,
                        PengembanganTersusStatus.ApprovedByDirjen => (int)PengembanganTersusStatus.ApprovedByEvaluator,
                        PengembanganTersusStatus.InvoiceGenerated => (int)PengembanganTersusStatus.ApprovedByDirektur,
                        _ => -1
                    };
                case LayananType.PengoperasianTersus:
                    var pengoperasianTersusNextStatus = (PengoperasianTersusStatus)nextStatusNumber;
                    return pengoperasianTersusNextStatus switch
                    {
                        PengoperasianTersusStatus.ApprovedByKasubdit => (int)PengoperasianTersusStatus.ApprovedByEvaluator,
                        PengoperasianTersusStatus.ApprovedByKabagHukum => (int)PengoperasianTersusStatus.ApprovedByEvaluator,
                        PengoperasianTersusStatus.ApprovedByDirektur => (int)PengoperasianTersusStatus.ApprovedByEvaluator,
                        PengoperasianTersusStatus.Finished => (int)PengoperasianTersusStatus.ApprovedByKasubdit,
                        _ => -1
                    };
                case LayananType.PerpanjanganPengoperasianTersus:
                    var perpanjanganPengoperasianTersusNextStatus = (PerpanjanganPengoperasianTersusStatus)nextStatusNumber;
                    return perpanjanganPengoperasianTersusNextStatus switch
                    {
                        PerpanjanganPengoperasianTersusStatus.ApprovedByKasubdit => (int)PerpanjanganPengoperasianTersusStatus.ApprovedByEvaluator,
                        PerpanjanganPengoperasianTersusStatus.ApprovedByKabagHukum => (int)PerpanjanganPengoperasianTersusStatus.ApprovedByEvaluator,
                        PerpanjanganPengoperasianTersusStatus.ApprovedByDirektur => (int)PerpanjanganPengoperasianTersusStatus.ApprovedByEvaluator,
                        PerpanjanganPengoperasianTersusStatus.Finished => (int)PerpanjanganPengoperasianTersusStatus.ApprovedByKasubdit,
                        _ => -1
                    };
                case LayananType.PerpanjanganPembangunanTersus:
                    var perpanjanganPembangunanTersusNextStatus = (PerpanjanganPembangunanTersusStatus)nextStatusNumber;
                    return perpanjanganPembangunanTersusNextStatus switch
                    {
                        PerpanjanganPembangunanTersusStatus.ApprovedByKasubdit => (int)PerpanjanganPembangunanTersusStatus.ApprovedByEvaluator,
                        PerpanjanganPembangunanTersusStatus.ApprovedByDirektur => (int)PerpanjanganPembangunanTersusStatus.ApprovedByEvaluator,
                        PerpanjanganPembangunanTersusStatus.ApprovedByKabagHukum => (int)PerpanjanganPembangunanTersusStatus.ApprovedByEvaluator,
                        PerpanjanganPembangunanTersusStatus.ApprovedByDirjen => (int)PerpanjanganPembangunanTersusStatus.ApprovedByEvaluator,
                        PerpanjanganPembangunanTersusStatus.InvoiceGenerated => (int)PerpanjanganPembangunanTersusStatus.ApprovedByDirektur,
                        _ => -1
                    };
                case LayananType.PerpanjanganPengembanganTersus:
                    var perpanjanganPengembanganTersusNextStatus = (PerpanjanganPengembanganTersusStatus)nextStatusNumber;
                    return perpanjanganPengembanganTersusNextStatus switch
                    {
                        PerpanjanganPengembanganTersusStatus.ApprovedByKasubdit => (int)PerpanjanganPengembanganTersusStatus.ApprovedByEvaluator,
                        PerpanjanganPengembanganTersusStatus.ApprovedByDirektur => (int)PerpanjanganPengembanganTersusStatus.ApprovedByEvaluator,
                        PerpanjanganPengembanganTersusStatus.ApprovedByKabagHukum => (int)PerpanjanganPengembanganTersusStatus.ApprovedByEvaluator,
                        PerpanjanganPengembanganTersusStatus.ApprovedByDirjen => (int)PerpanjanganPengembanganTersusStatus.ApprovedByEvaluator,
                        PerpanjanganPengembanganTersusStatus.InvoiceGenerated => (int)PerpanjanganPengembanganTersusStatus.ApprovedByDirektur,
                        _ => -1
                    };
                case LayananType.PenyesuaianTersus:
                    var penyesuaianTersusNextStatus = (PenyesuaianTersusStatus)nextStatusNumber;
                    return penyesuaianTersusNextStatus switch
                    {
                        PenyesuaianTersusStatus.ApprovedByKasubdit => (int)PenyesuaianTersusStatus.ApprovedByEvaluator,
                        PenyesuaianTersusStatus.ApprovedByKabagHukum => (int)PenyesuaianTersusStatus.ApprovedByEvaluator,
                        PenyesuaianTersusStatus.ApprovedByDirektur => (int)PenyesuaianTersusStatus.ApprovedByEvaluator,
                        PenyesuaianTersusStatus.Finished => (int)PenyesuaianTersusStatus.ApprovedByKasubdit,
                        _ => -1
                    };
                default:
                    return -1;
            }
        }
    }
}
