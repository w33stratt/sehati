using MassTransit.Initializers;
using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Layanan;
using Model.Layanan.TUKS.Pembangunan;
using Model.Layanan.TUKS.Pengembangan;
using Model.Layanan.TUKS.Pengoperasian;
using Model.Layanan.TUKS.Penyesuaian;
using Model.Layanan.TUKS.PerpanjanganPembangunan;
using Model.Layanan.TUKS.PerpanjanganPengembangan;
using Model.Layanan.TUKS.PerpanjanganPengoperasian;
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
    public class TuksTaskAssignedEventHandler : INotificationHandler<TuksTaskAssignedEvent>
    {
        private readonly EmployeeController employeeController;
        private readonly IConfiguration configuration;
        private readonly ILayananNotificationService layananNotificationService;

        public TuksTaskAssignedEventHandler(
            EmployeeController employeeController,
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
            )
        {
            this.employeeController = employeeController;
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public async Task Handle(TuksTaskAssignedEvent nEvent, CancellationToken cancellationToken)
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

        private string GetName(TuksTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var approvalStatus = nEvent.ApprovalStatus;
            var nextStatusNumber = nEvent.NextStatusNumber;

            if (approvalStatus.HasValue && approvalStatus.Value == ApprovalStatus.Return)
                nextStatusNumber = GetReturnStatusNumber(layananType, nextStatusNumber);


            switch (layananType)
            {
                case LayananType.BaPembangunanTuks:
                    var baPembangunanTuksNextStatus = (BeritaAcaraPembangunanTuksStatus)nextStatusNumber;
                    return baPembangunanTuksNextStatus switch
                    {
                        BeritaAcaraPembangunanTuksStatus.AuditDateAssigned => "Penentuan Tanggal Audit Berita Acara Pembangunan Tuks",
                        BeritaAcaraPembangunanTuksStatus.VerifiedByPortAuthority => "Verifikasi Berita Acara Pembangunan Tuks",
                        BeritaAcaraPembangunanTuksStatus.VerifiedByNavigationDistrict => "Verifikasi Berita Acara Pembangunan Tuks",
                        BeritaAcaraPembangunanTuksStatus.Finished => "Persetujuan Berita Acara Pembangunan Tuks",
                        _ => "Tugas Berita Acara Pembangunan Tuks"
                    };
                case LayananType.BaPengembanganTuks:
                    var baPengembanganTuksNextStatus = (BeritaAcaraPengembanganTuksStatus)nextStatusNumber;
                    return baPengembanganTuksNextStatus switch
                    {
                        BeritaAcaraPengembanganTuksStatus.AuditDateAssigned => "Penentuan Tanggal Audit Berita Acara Pengembangan Tuks",
                        BeritaAcaraPengembanganTuksStatus.VerifiedByPortAuthority => "Verifikasi Berita Acara Pengembangan Tuks",
                        BeritaAcaraPengembanganTuksStatus.VerifiedByNavigationDistrict => "Verifikasi Berita Acara Pengembangan Tuks",
                        BeritaAcaraPengembanganTuksStatus.Finished => "Persetujuan Berita Acara Pengembangan Tuks",
                        _ => "Tugas Berita Acara Pengembangan Tuks"
                    };
                case LayananType.BaPengoperasianTuks:
                    var baPengoperasianTuksNextStatus = (BeritaAcaraPengoperasianTuksStatus)nextStatusNumber;
                    return baPengoperasianTuksNextStatus switch
                    {
                        BeritaAcaraPengoperasianTuksStatus.AuditDateAssigned => "Penentuan Tanggal Audit Berita Acara Pengoperasian Tuks",
                        BeritaAcaraPengoperasianTuksStatus.VerifiedByPortAuthority => "Verifikasi Berita Acara Pengoperasian Tuks",
                        BeritaAcaraPengoperasianTuksStatus.Finished => "Persetujuan Berita Acara Pengoperasian Tuks",
                        _ => "Tugas Berita Acara Pengoperasian Tuks"
                    };
                case LayananType.BaPerpanjanganPengoperasianTuks:
                    var baPerpanjanganPengoperasianTuksNextStatus = (BeritaAcaraPerpanjanganPengoperasianTuksStatus)nextStatusNumber;
                    return baPerpanjanganPengoperasianTuksNextStatus switch
                    {
                        BeritaAcaraPerpanjanganPengoperasianTuksStatus.AuditDateAssigned => "Penentuan Tanggal Audit Berita Acara Perpanjangan Pengoperasian Tuks",
                        BeritaAcaraPerpanjanganPengoperasianTuksStatus.VerifiedByPortAuthority => "Verifikasi Berita Acara Perpanjangan Pengoperasian Tuks",
                        BeritaAcaraPerpanjanganPengoperasianTuksStatus.Finished => "Persetujuan Berita Acara Perpanjangan Pengoperasian Tuks",
                        _ => "Tugas Berita Acara Perpanjangan Pengoperasian Tuks"
                    };
                case LayananType.BaPerpanjanganPembangunanTuks:
                    var baPerpanjanganPembangunanTuksNextStatus = (BeritaAcaraPerpanjanganPembangunanTuksStatus)nextStatusNumber;
                    return baPerpanjanganPembangunanTuksNextStatus switch
                    {
                        BeritaAcaraPerpanjanganPembangunanTuksStatus.AuditDateAssigned => "Penentuan Tanggal Audit Berita Acara Perpanjangan Pembangunan Tuks",
                        BeritaAcaraPerpanjanganPembangunanTuksStatus.VerifiedByPortAuthority => "Verifikasi Berita Acara Perpanjangan Pembangunan Tuks",
                        BeritaAcaraPerpanjanganPembangunanTuksStatus.VerifiedByNavigationDistrict => "Verifikasi Berita Acara Perpanjangan Pembangunan Tuks",
                        BeritaAcaraPerpanjanganPembangunanTuksStatus.Finished => "Persetujuan Berita Acara Perpanjangan Pembangunan Tuks",
                        _ => "Tugas Berita Acara Perpanjangan Pembangunan Tuks"
                    };
                case LayananType.BaPerpanjanganPengembanganTuks:
                    var baPerpanjanganPengembanganTuksNextStatus = (BeritaAcaraPerpanjanganPengembanganTuksStatus)nextStatusNumber;
                    return baPerpanjanganPengembanganTuksNextStatus switch
                    {
                        BeritaAcaraPerpanjanganPengembanganTuksStatus.AuditDateAssigned => "Penentuan Tanggal Audit Berita Acara Perpanjangan Pengembangan Tuks",
                        BeritaAcaraPerpanjanganPengembanganTuksStatus.VerifiedByPortAuthority => "Verifikasi Berita Acara Perpanjangan Pengembangan Tuks",
                        BeritaAcaraPerpanjanganPengembanganTuksStatus.VerifiedByNavigationDistrict => "Verifikasi Berita Acara Perpanjangan Pengembangan Tuks",
                        BeritaAcaraPerpanjanganPengembanganTuksStatus.Finished => "Persetujuan Berita Acara Perpanjangan Pengembangan Tuks",
                        _ => "Tugas Berita Acara Perpanjangan Pengembangan Tuks"
                    };
                case LayananType.BaPenyesuaianTuks:
                    var baPenyesuaianTuksNextStatus = (BeritaAcaraPenyesuaianTuksStatus)nextStatusNumber;
                    return baPenyesuaianTuksNextStatus switch
                    {
                        BeritaAcaraPenyesuaianTuksStatus.AuditDateAssigned => "Penentuan Tanggal Audit Berita Acara Penyesuaian Tuks",
                        BeritaAcaraPenyesuaianTuksStatus.VerifiedByPortAuthority => "Verifikasi Berita Acara Penyesuaian Tuks",
                        BeritaAcaraPenyesuaianTuksStatus.VerifiedByNavigationDistrict => "Verifikasi Berita Acara Penyesuaian Tuks",
                        BeritaAcaraPenyesuaianTuksStatus.Finished => "Persetujuan Berita Acara Penyesuaian Tuks",
                        _ => "Tugas Berita Acara Penyesuaian Tuks"
                    };
                case LayananType.PembangunanTuks:
                    var pembangunanTuksNextStatus = (PembangunanTuksStatus)nextStatusNumber;
                    return pembangunanTuksNextStatus switch
                    {
                        PembangunanTuksStatus.ApprovedByEvaluator => "Evaluasi Pembangunan Tuks",
                        PembangunanTuksStatus.ApprovedByCoordinator => "Verifikasi Pembangunan Tuks Oleh Koordinator",
                        PembangunanTuksStatus.ApprovedByKasubdit => "Verifikasi Pembangunan Tuks Oleh Kasubdit",
                        PembangunanTuksStatus.ApprovedByDirektur => "Verifikasi Pembangunan Tuks Oleh Direktur",
                        PembangunanTuksStatus.ApprovedByKabagHukum => "Verifikasi Pembangunan Tuks Oleh Kabag Hukum",
                        PembangunanTuksStatus.ApprovedByDirjen => "Persetujuan Pembangunan Tuks Oleh Dirjen",
                        _ => "Tugas Pembangunan Tuks"
                    };
                case LayananType.PengembanganTuks:
                    var pengembanganTuksNextStatus = (PengembanganTuksStatus)nextStatusNumber;
                    return pengembanganTuksNextStatus switch
                    {
                        PengembanganTuksStatus.ApprovedByEvaluator => "Evaluasi Pengembangan Tuks",
                        PengembanganTuksStatus.ApprovedByCoordinator => "Verifikasi Pengembangan Tuks Oleh Koordinator",
                        PengembanganTuksStatus.ApprovedByKasubdit => "Verifikasi Pengembangan Tuks Oleh Kasubdit",
                        PengembanganTuksStatus.ApprovedByDirektur => "Verifikasi Pengembangan Tuks Oleh Direktur",
                        PengembanganTuksStatus.ApprovedByKabagHukum => "Verifikasi Pengembangan Tuks Oleh Kabag Hukum",
                        PengembanganTuksStatus.ApprovedByDirjen => "Persetujuan Pengembangan Tuks Oleh Dirjen",
                        _ => "Tugas Pengembangan Tuks"
                    };
                case LayananType.PengoperasianTuks:
                    var pengoperasianTuksNextStatus = (PengoperasianTuksStatus)nextStatusNumber;
                    return pengoperasianTuksNextStatus switch
                    {
                        PengoperasianTuksStatus.ApprovedByEvaluator => "Evaluasi Pengoperasian Tuks",
                        PengoperasianTuksStatus.ApprovedByCoordinator => "Verifikasi Pengoperasian Tuks Oleh Koordinator",
                        PengoperasianTuksStatus.ApprovedByKasubdit => "Verifikasi Pengoperasian Tuks Oleh Kasubdit",                        
                        PengoperasianTuksStatus.ApprovedByKabagHukum => "Verifikasi Pengoperasian Tuks Oleh Kabag Hukum",
                        PengoperasianTuksStatus.ApprovedByDirektur => "Persetujuan Pengoperasian Tuks Oleh Direktur",
                        _ => "Tugas Pengoperasian Tuks"
                    };
                case LayananType.PerpanjanganPengoperasianTuks:
                    var perpanjanganPengoperasianTuksNextStatus = (PerpanjanganPengoperasianTuksStatus)nextStatusNumber;
                    return perpanjanganPengoperasianTuksNextStatus switch
                    {
                        PerpanjanganPengoperasianTuksStatus.ApprovedByEvaluator => "Evaluasi Perpanjangan Pengoperasian Tuks",
                        PerpanjanganPengoperasianTuksStatus.ApprovedByCoordinator => "Verifikasi Perpanjangan Pengoperasian Tuks Oleh Koordinator",
                        PerpanjanganPengoperasianTuksStatus.ApprovedByKasubdit => "Verifikasi Perpanjangan Pengoperasian Tuks Oleh Kasubdit",                        
                        PerpanjanganPengoperasianTuksStatus.ApprovedByKabagHukum => "Verifikasi Perpanjangan Pengoperasian Tuks Oleh Kabag Hukum",
                        PerpanjanganPengoperasianTuksStatus.ApprovedByDirektur => "Persetujuan Perpanjangan Pengoperasian Tuks Oleh Direktur",
                        _ => "Tugas Perpanjangan Pengoperasian Tuks"
                    };
                case LayananType.PerpanjanganPembangunanTuks:
                    var perpanjanganPembangunanTuksNextStatus = (PerpanjanganPembangunanTuksStatus)nextStatusNumber;
                    return perpanjanganPembangunanTuksNextStatus switch
                    {
                        PerpanjanganPembangunanTuksStatus.ApprovedByEvaluator => "Evaluasi Perpanjangan Pembangunan Tuks",
                        PerpanjanganPembangunanTuksStatus.ApprovedByCoordinator => "Verifikasi Perpanjangan Pembangunan Tuks Oleh Koordinator",
                        PerpanjanganPembangunanTuksStatus.ApprovedByKasubdit => "Verifikasi Perpanjangan Pembangunan Tuks Oleh Kasubdit",
                        PerpanjanganPembangunanTuksStatus.ApprovedByDirektur => "Verifikasi Perpanjangan Pembangunan Tuks Oleh Direktur",
                        PerpanjanganPembangunanTuksStatus.ApprovedByKabagHukum => "Verifikasi Perpanjangan Pembangunan Tuks Oleh Kabag Hukum",
                        PerpanjanganPembangunanTuksStatus.ApprovedByDirjen => "Persetujuan Perpanjangan Pembangunan Tuks Oleh Dirjen",
                        _ => "Tugas Perpanjangan Pembangunan Tuks"
                    };
                case LayananType.PerpanjanganPengembanganTuks:
                    var perpanjanganPengembanganTuksNextStatus = (PerpanjanganPengembanganTuksStatus)nextStatusNumber;
                    return perpanjanganPengembanganTuksNextStatus switch
                    {
                        PerpanjanganPengembanganTuksStatus.ApprovedByEvaluator => "Evaluasi Perpanjangan Pengembangan Tuks",
                        PerpanjanganPengembanganTuksStatus.ApprovedByCoordinator => "Verifikasi Perpanjangan Pengembangan Tuks Oleh Koordinator",
                        PerpanjanganPengembanganTuksStatus.ApprovedByKasubdit => "Verifikasi Perpanjangan Pengembangan Tuks Oleh Kasubdit",
                        PerpanjanganPengembanganTuksStatus.ApprovedByDirektur => "Verifikasi Perpanjangan Pengembangan Tuks Oleh Direktur",
                        PerpanjanganPengembanganTuksStatus.ApprovedByKabagHukum => "Verifikasi Perpanjangan Pengembangan Tuks Oleh Kabag Hukum",
                        PerpanjanganPengembanganTuksStatus.ApprovedByDirjen => "Persetujuan Perpanjangan Pengembangan Tuks Oleh Dirjen",
                        _ => "Tugas Perpanjangan Pengembangan Tuks"
                    };
                case LayananType.PenyesuaianTuks:
                    var penyesuaianTuksNextStatus = (PenyesuaianTuksStatus)nextStatusNumber;
                    return penyesuaianTuksNextStatus switch
                    {
                        PenyesuaianTuksStatus.ApprovedByEvaluator => "Evaluasi Penyesuaian Tuks",
                        PenyesuaianTuksStatus.ApprovedByCoordinator => "Verifikasi Penyesuaian Tuks Oleh Koordinator",
                        PenyesuaianTuksStatus.ApprovedByKasubdit => "Verifikasi Penyesuaian Tuks Oleh Kasubdit",                        
                        PenyesuaianTuksStatus.ApprovedByKabagHukum => "Verifikasi Penyesuaian Tuks Oleh Kabag Hukum",
                        PenyesuaianTuksStatus.ApprovedByDirektur => "Persetujuan Penyesuaian Tuks Oleh Direktur",
                        _ => "Tugas Penyesuaian Tuks"
                    };
                default:
                    return "Tugas Belum Ada Nama";
            }
        }

        private string GetUrl(TuksTaskAssignedEvent nEvent)
        {
            var frontendUrl = configuration["FrontendHost"];
            var layananType = nEvent.LayananType;
            var number = nEvent.Number;

            return layananType switch
            {
                LayananType.BaPembangunanTuks => frontendUrl + "/layanan/tuks/pembangunan/berita-acara?keywords=" + number,
                LayananType.BaPengembanganTuks => frontendUrl + "/layanan/tuks/pengembangan/berita-acara?keywords=" + number,
                LayananType.BaPengoperasianTuks => frontendUrl + "/layanan/tuks/pengoperasian/berita-acara?keywords=" + number,
                LayananType.BaPerpanjanganPengoperasianTuks => frontendUrl + "/layanan/tuks/perpanjangan/pengoperasian/berita-acara?keywords=" + number,
                LayananType.BaPerpanjanganPembangunanTuks => frontendUrl + "/layanan/tuks/perpanjangan/pembangunan/berita-acara?keywords=" + number,
                LayananType.BaPerpanjanganPengembanganTuks => frontendUrl + "/layanan/tuks/perpanjangan/pengembangan/berita-acara?keywords=" + number,
                LayananType.BaPenyesuaianTuks => frontendUrl + "/layanan/tuks/penyesuaian/berita-acara?keywords=" + number,
                LayananType.PembangunanTuks => frontendUrl + "/layanan/tuks/pembangunan/permit?keywords=" + number,
                LayananType.PengembanganTuks => frontendUrl + "/layanan/tuks/pengembangan/permit?keywords=" + number,
                LayananType.PengoperasianTuks => frontendUrl + "/layanan/tuks/pengoperasian/permit?keywords=" + number,
                LayananType.PerpanjanganPengoperasianTuks => frontendUrl + "/layanan/tuks/perpanjangan/pengoperasian/permit?keywords=" + number,
                LayananType.PerpanjanganPembangunanTuks => frontendUrl + "/layanan/tuks/perpanjangan/pembangunan/permit?keywords=" + number,
                LayananType.PerpanjanganPengembanganTuks => frontendUrl + "/layanan/tuks/perpanjangan/pengembangan/permit?keywords=" + number,
                LayananType.PenyesuaianTuks => frontendUrl + "/layanan/tuks/penyesuaian/permit?keywords=" + number,
                _ => frontendUrl
            };
        }

        private async Task<List<Employee>> GetEmployees(TuksTaskAssignedEvent nEvent)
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
                case LayananType.BaPembangunanTuks:
                    var baPembangunanTuksNextStatus = (BeritaAcaraPembangunanTuksStatus)nextStatusNumber;
                    return baPembangunanTuksNextStatus switch
                    {
                        BeritaAcaraPembangunanTuksStatus.AuditDateAssigned => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPembangunanTuksStatus.VerifiedByPortAuthority => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPembangunanTuksStatus.VerifiedByNavigationDistrict => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.NavigationDistrictHead, satkerCode),
                        BeritaAcaraPembangunanTuksStatus.Finished => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        _ => []
                    };
                case LayananType.BaPengembanganTuks:
                    var baPengembanganTuksNextStatus = (BeritaAcaraPengembanganTuksStatus)nextStatusNumber;
                    return baPengembanganTuksNextStatus switch
                    {
                        BeritaAcaraPengembanganTuksStatus.AuditDateAssigned => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPengembanganTuksStatus.VerifiedByPortAuthority => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPengembanganTuksStatus.VerifiedByNavigationDistrict => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.NavigationDistrictHead, satkerCode),
                        BeritaAcaraPengembanganTuksStatus.Finished => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        _ => []
                    };
                case LayananType.BaPengoperasianTuks:
                    var baPengoperasianTuksNextStatus = (BeritaAcaraPengoperasianTuksStatus)nextStatusNumber;
                    return baPengoperasianTuksNextStatus switch
                    {
                        BeritaAcaraPengoperasianTuksStatus.AuditDateAssigned => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPengoperasianTuksStatus.VerifiedByPortAuthority => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPengoperasianTuksStatus.Finished => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        _ => []
                    };
                case LayananType.BaPerpanjanganPengoperasianTuks:
                    var baPerpanjanganPengoperasianTuksNextStatus = (BeritaAcaraPerpanjanganPengoperasianTuksStatus)nextStatusNumber;
                    return baPerpanjanganPengoperasianTuksNextStatus switch
                    {
                        BeritaAcaraPerpanjanganPengoperasianTuksStatus.AuditDateAssigned => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPerpanjanganPengoperasianTuksStatus.VerifiedByPortAuthority => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPerpanjanganPengoperasianTuksStatus.Finished => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        _ => []
                    };
                case LayananType.BaPerpanjanganPembangunanTuks:
                    var baPerpanjanganPembangunanTuksNextStatus = (BeritaAcaraPerpanjanganPembangunanTuksStatus)nextStatusNumber;
                    return baPerpanjanganPembangunanTuksNextStatus switch
                    {
                        BeritaAcaraPerpanjanganPembangunanTuksStatus.AuditDateAssigned => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPerpanjanganPembangunanTuksStatus.VerifiedByPortAuthority => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPerpanjanganPembangunanTuksStatus.VerifiedByNavigationDistrict => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.NavigationDistrictHead, satkerCode),
                        BeritaAcaraPerpanjanganPembangunanTuksStatus.Finished => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        _ => []
                    };
                case LayananType.BaPerpanjanganPengembanganTuks:
                    var baPerpanjanganPengembanganTuksNextStatus = (BeritaAcaraPerpanjanganPengembanganTuksStatus)nextStatusNumber;
                    return baPerpanjanganPengembanganTuksNextStatus switch
                    {
                        BeritaAcaraPerpanjanganPengembanganTuksStatus.AuditDateAssigned => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPerpanjanganPengembanganTuksStatus.VerifiedByPortAuthority => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPerpanjanganPengembanganTuksStatus.VerifiedByNavigationDistrict => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.NavigationDistrictHead, satkerCode),
                        BeritaAcaraPerpanjanganPengembanganTuksStatus.Finished => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        _ => []
                    };
                case LayananType.BaPenyesuaianTuks:
                    var baPenyesuaianTuksNextStatus = (BeritaAcaraPenyesuaianTuksStatus)nextStatusNumber;
                    return baPenyesuaianTuksNextStatus switch
                    {
                        BeritaAcaraPenyesuaianTuksStatus.AuditDateAssigned => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPenyesuaianTuksStatus.VerifiedByPortAuthority => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        BeritaAcaraPenyesuaianTuksStatus.VerifiedByNavigationDistrict => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.NavigationDistrictHead, satkerCode),
                        BeritaAcaraPenyesuaianTuksStatus.Finished => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.PortAuthorityHead, satkerCode),
                        _ => []
                    };
                case LayananType.PembangunanTuks:
                    var pembangunanTuksNextStatus = (PembangunanTuksStatus)nextStatusNumber;
                    return pembangunanTuksNextStatus switch
                    {
                        PembangunanTuksStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PembangunanTuksEvaluator, PembangunanTuks, long>(nEvent.Id),
                        PembangunanTuksStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksKasi, null),
                        PembangunanTuksStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksKasubdit, null),
                        PembangunanTuksStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksDirektur, null),
                        PembangunanTuksStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        PembangunanTuksStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                case LayananType.PengembanganTuks:
                    var pengembanganTuksNextStatus = (PengembanganTuksStatus)nextStatusNumber;
                    return pengembanganTuksNextStatus switch
                    {
                        PengembanganTuksStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PengembanganTuksEvaluator, PengembanganTuks, long>(nEvent.Id),
                        PengembanganTuksStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksKasi, null),
                        PengembanganTuksStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksKasubdit, null),
                        PengembanganTuksStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksDirektur, null),
                        PengembanganTuksStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        PengembanganTuksStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                case LayananType.PengoperasianTuks:
                    var pengoperasianTuksNextStatus = (PengoperasianTuksStatus)nextStatusNumber;
                    return pengoperasianTuksNextStatus switch
                    {
                        PengoperasianTuksStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PengoperasianTuksEvaluator, PengoperasianTuks, long>(nEvent.Id),
                        PengoperasianTuksStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksKasi, null),
                        PengoperasianTuksStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksKasubdit, null),
                        PengoperasianTuksStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksDirektur, null),
                        PengoperasianTuksStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        _ => []
                    };
                case LayananType.PerpanjanganPengoperasianTuks:
                    var perpanjanganPengoperasianTuksNextStatus = (PerpanjanganPengoperasianTuksStatus)nextStatusNumber;
                    return perpanjanganPengoperasianTuksNextStatus switch
                    {
                        PerpanjanganPengoperasianTuksStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PerpanjanganPengoperasianTuksEvaluator, PerpanjanganPengoperasianTuks, long>(nEvent.Id),
                        PerpanjanganPengoperasianTuksStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksKasi, null),
                        PerpanjanganPengoperasianTuksStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksKasubdit, null),
                        PerpanjanganPengoperasianTuksStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksDirektur, null),
                        PerpanjanganPengoperasianTuksStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        _ => []
                    };
                case LayananType.PerpanjanganPembangunanTuks:
                    var perpanjanganPembangunanTuksNextStatus = (PerpanjanganPembangunanTuksStatus)nextStatusNumber;
                    return perpanjanganPembangunanTuksNextStatus switch
                    {
                        PerpanjanganPembangunanTuksStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PerpanjanganPembangunanTuksEvaluator, PerpanjanganPembangunanTuks, long>(nEvent.Id),
                        PerpanjanganPembangunanTuksStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksKasi, null),
                        PerpanjanganPembangunanTuksStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksKasubdit, null),
                        PerpanjanganPembangunanTuksStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksDirektur, null),
                        PerpanjanganPembangunanTuksStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        PerpanjanganPembangunanTuksStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                case LayananType.PerpanjanganPengembanganTuks:
                    var perpanjanganPengembanganTuksNextStatus = (PerpanjanganPengembanganTuksStatus)nextStatusNumber;
                    return perpanjanganPengembanganTuksNextStatus switch
                    {
                        PerpanjanganPengembanganTuksStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PerpanjanganPengembanganTuksEvaluator, PerpanjanganPengembanganTuks, long>(nEvent.Id),
                        PerpanjanganPengembanganTuksStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksKasi, null),
                        PerpanjanganPengembanganTuksStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksKasubdit, null),
                        PerpanjanganPengembanganTuksStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksDirektur, null),
                        PerpanjanganPengembanganTuksStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                        PerpanjanganPengembanganTuksStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                        _ => []
                    };
                case LayananType.PenyesuaianTuks:
                    var penyesuaianTuksNextStatus = (PenyesuaianTuksStatus)nextStatusNumber;
                    return penyesuaianTuksNextStatus switch
                    {
                        PenyesuaianTuksStatus.ApprovedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<PenyesuaianTuksEvaluator, PenyesuaianTuks, long>(nEvent.Id),
                        PenyesuaianTuksStatus.ApprovedByCoordinator => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksKasi, null),
                        PenyesuaianTuksStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksKasubdit, null),
                        PenyesuaianTuksStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.TuksDirektur, null),
                        PenyesuaianTuksStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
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
                case LayananType.PembangunanTuks:
                    var pembangunanTuksNextStatus = (PembangunanTuksStatus)nextStatusNumber;
                    return pembangunanTuksNextStatus switch
                    {
                        PembangunanTuksStatus.ApprovedByKasubdit => (int)PembangunanTuksStatus.ApprovedByEvaluator,
                        PembangunanTuksStatus.ApprovedByDirektur => (int)PembangunanTuksStatus.ApprovedByEvaluator,
                        PembangunanTuksStatus.ApprovedByKabagHukum => (int)PembangunanTuksStatus.ApprovedByEvaluator,
                        PembangunanTuksStatus.ApprovedByDirjen => (int)PembangunanTuksStatus.ApprovedByEvaluator,
                        PembangunanTuksStatus.InvoiceGenerated => (int)PembangunanTuksStatus.ApprovedByDirektur,
                        _ => -1
                    };
                case LayananType.PengembanganTuks:
                    var pengembanganTuksNextStatus = (PengembanganTuksStatus)nextStatusNumber;
                    return pengembanganTuksNextStatus switch
                    {
                        PengembanganTuksStatus.ApprovedByKasubdit => (int)PengembanganTuksStatus.ApprovedByEvaluator,
                        PengembanganTuksStatus.ApprovedByDirektur => (int)PengembanganTuksStatus.ApprovedByEvaluator,
                        PengembanganTuksStatus.ApprovedByKabagHukum => (int)PengembanganTuksStatus.ApprovedByEvaluator,
                        PengembanganTuksStatus.ApprovedByDirjen => (int)PengembanganTuksStatus.ApprovedByEvaluator,
                        PengembanganTuksStatus.InvoiceGenerated => (int)PengembanganTuksStatus.ApprovedByDirektur,
                        _ => -1
                    };
                case LayananType.PengoperasianTuks:
                    var pengoperasianTuksNextStatus = (PengoperasianTuksStatus)nextStatusNumber;
                    return pengoperasianTuksNextStatus switch
                    {
                        PengoperasianTuksStatus.ApprovedByKasubdit => (int)PengoperasianTuksStatus.ApprovedByEvaluator,
                        PengoperasianTuksStatus.ApprovedByKabagHukum => (int)PengoperasianTuksStatus.ApprovedByEvaluator,
                        PengoperasianTuksStatus.ApprovedByDirektur => (int)PengoperasianTuksStatus.ApprovedByEvaluator,
                        PengoperasianTuksStatus.Finished => (int)PengoperasianTuksStatus.ApprovedByKasubdit,
                        _ => -1
                    };
                case LayananType.PerpanjanganPengoperasianTuks:
                    var perpanjanganPengoperasianTuksNextStatus = (PerpanjanganPengoperasianTuksStatus)nextStatusNumber;
                    return perpanjanganPengoperasianTuksNextStatus switch
                    {
                        PerpanjanganPengoperasianTuksStatus.ApprovedByKasubdit => (int)PerpanjanganPengoperasianTuksStatus.ApprovedByEvaluator,
                        PerpanjanganPengoperasianTuksStatus.ApprovedByKabagHukum => (int)PerpanjanganPengoperasianTuksStatus.ApprovedByEvaluator,
                        PerpanjanganPengoperasianTuksStatus.ApprovedByDirektur => (int)PerpanjanganPengoperasianTuksStatus.ApprovedByEvaluator,
                        PerpanjanganPengoperasianTuksStatus.Finished => (int)PerpanjanganPengoperasianTuksStatus.ApprovedByKasubdit,
                        _ => -1
                    };
                case LayananType.PerpanjanganPembangunanTuks:
                    var perpanjanganPembangunanTuksNextStatus = (PerpanjanganPembangunanTuksStatus)nextStatusNumber;
                    return perpanjanganPembangunanTuksNextStatus switch
                    {
                        PerpanjanganPembangunanTuksStatus.ApprovedByKasubdit => (int)PerpanjanganPembangunanTuksStatus.ApprovedByEvaluator,
                        PerpanjanganPembangunanTuksStatus.ApprovedByDirektur => (int)PerpanjanganPembangunanTuksStatus.ApprovedByEvaluator,
                        PerpanjanganPembangunanTuksStatus.ApprovedByKabagHukum => (int)PerpanjanganPembangunanTuksStatus.ApprovedByEvaluator,
                        PerpanjanganPembangunanTuksStatus.ApprovedByDirjen => (int)PerpanjanganPembangunanTuksStatus.ApprovedByEvaluator,
                        PerpanjanganPembangunanTuksStatus.InvoiceGenerated => (int)PerpanjanganPembangunanTuksStatus.ApprovedByDirektur,
                        _ => -1
                    };
                case LayananType.PerpanjanganPengembanganTuks:
                    var perpanjanganPengembanganTuksNextStatus = (PerpanjanganPengembanganTuksStatus)nextStatusNumber;
                    return perpanjanganPengembanganTuksNextStatus switch
                    {
                        PerpanjanganPengembanganTuksStatus.ApprovedByKasubdit => (int)PerpanjanganPengembanganTuksStatus.ApprovedByEvaluator,
                        PerpanjanganPengembanganTuksStatus.ApprovedByDirektur => (int)PerpanjanganPengembanganTuksStatus.ApprovedByEvaluator,
                        PerpanjanganPengembanganTuksStatus.ApprovedByKabagHukum => (int)PerpanjanganPengembanganTuksStatus.ApprovedByEvaluator,
                        PerpanjanganPengembanganTuksStatus.ApprovedByDirjen => (int)PerpanjanganPengembanganTuksStatus.ApprovedByEvaluator,
                        PerpanjanganPengembanganTuksStatus.InvoiceGenerated => (int)PerpanjanganPengembanganTuksStatus.ApprovedByDirektur,
                        _ => -1
                    };
                case LayananType.PenyesuaianTuks:
                    var penyesuaianTuksNextStatus = (PenyesuaianTuksStatus)nextStatusNumber;
                    return penyesuaianTuksNextStatus switch
                    {
                        PenyesuaianTuksStatus.ApprovedByKasubdit => (int)PenyesuaianTuksStatus.ApprovedByEvaluator,
                        PenyesuaianTuksStatus.ApprovedByKabagHukum => (int)PenyesuaianTuksStatus.ApprovedByEvaluator,
                        PenyesuaianTuksStatus.ApprovedByDirektur => (int)PenyesuaianTuksStatus.ApprovedByEvaluator,
                        PenyesuaianTuksStatus.Finished => (int)PenyesuaianTuksStatus.ApprovedByKasubdit,
                        _ => -1
                    };
                default:
                    return -1;
            }
        }
    }
}
