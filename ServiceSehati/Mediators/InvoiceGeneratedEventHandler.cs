using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Notification;
using Model.Notification.Dto;
using ServiceSehati.Services.Interfaces;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

namespace ServiceSehati.Mediators
{
    public class InvoiceGeneratedEventHandler : INotificationHandler<InvoiceGeneratedEvent>
    {
        private readonly IConfiguration configuration;
        private readonly ILayananNotificationService layananNotificationService;

        public InvoiceGeneratedEventHandler(
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService)
        {
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public async Task Handle(InvoiceGeneratedEvent nEvent, CancellationToken cancellationToken)
        {
            var notification = new NotificationDto
            {
                Type = NotificationType.Email | NotificationType.Whatsapp,
                Emails = nEvent.Company != null ? [nEvent.Company.Email] : [],
                PhoneNumbers = nEvent.Company != null ? [nEvent.Company.PhoneNumber] : [],
                Payload = new Dictionary<string, string>
                {
                    { "Number", nEvent.Number },
                    { "Title", GetTitle(nEvent) },
                    { "Url", GetUrl(nEvent) }
                }
            };

            await layananNotificationService.SendDownloadAsync(notification);
        }

        private string GetUrl(InvoiceGeneratedEvent nEvent)
        {
            var frontendUrl = configuration["FrontendHost"];
            var layananType = nEvent.LayananType;
            var number = nEvent.Number;

            return layananType switch
            {
                LayananType.PembangunanTersus => frontendUrl + "/layanan/tersus/pembangunan/permit?keywords=" + number,
                LayananType.PengembanganTersus => frontendUrl + "/layanan/tersus/pengembangan/permit?keywords=" + number,
                LayananType.PengoperasianTersus => frontendUrl + "/layanan/tersus/pengoperasian/permit?keywords=" + number,
                LayananType.PerpanjanganPengoperasianTersus => frontendUrl + "/layanan/tersus/perpanjangan/pengoperasian/permit?keywords=" + number,
                LayananType.PerpanjanganPembangunanTersus => frontendUrl + "/layanan/tersus/perpanjangan/pembangunan/permit?keywords=" + number,
                LayananType.PerpanjanganPengembanganTersus => frontendUrl + "/layanan/tersus/perpanjangan/pengembangan/permit?keywords=" + number,
                LayananType.PenyesuaianTersus => frontendUrl + "/layanan/tersus/penyesuaian/permit?keywords=" + number,

                LayananType.PembangunanTuks => frontendUrl + "/layanan/tuks/pembangunan/permit?keywords=" + number,
                LayananType.PengembanganTuks => frontendUrl + "/layanan/tuks/pengembangan/permit?keywords=" + number,
                LayananType.PengoperasianTuks => frontendUrl + "/layanan/tuks/pengoperasian/permit?keywords=" + number,
                LayananType.PerpanjanganPengoperasianTuks => frontendUrl + "/layanan/tuks/perpanjangan/pengoperasian/permit?keywords=" + number,
                LayananType.PerpanjanganPembangunanTuks => frontendUrl + "/layanan/tuks/perpanjangan/pembangunan/permit?keywords=" + number,
                LayananType.PerpanjanganPengembanganTuks => frontendUrl + "/layanan/tuks/perpanjangan/pengembangan/permit?keywords=" + number,
                LayananType.PenyesuaianTuks => frontendUrl + "/layanan/tuks/penyesuaian/permit?keywords=" + number,

                LayananType.KerjaKeruk => frontendUrl + "/layanan/keruk/kerja-keruk?keywords=" + number,
                LayananType.PerpanjanganKerjaKeruk => frontendUrl + "/layanan/keruk/perpanjangan-kerja-keruk?keywords=" + number,
                LayananType.KerjaReklamasi => frontendUrl + "/layanan/keruk/kerja-reklamasi?keywords=" + number,
                LayananType.PerpanjanganKerjaReklamasi => frontendUrl + "/layanan/keruk/perpanjangan-kerja-reklamasi?keywords=" + number,
                LayananType.KerjaKerukReklamasi => frontendUrl + "/layanan/keruk-reklamasi/kerja?keywords=" + number,
                LayananType.PerpanjanganKerjaKerukReklamasi => frontendUrl + "/layanan/keruk/perpanjangan-keruk-dan-reklamasi?keywords=" + number,

                LayananType.PembangunanInstalasiPerairan => frontendUrl + "/layanan/pba/membangun-bangunan-instalasi-perairan?keywords=" + number,
                LayananType.PembongkaranInstalasiPerairan => frontendUrl + "/layanan/pba/pembongkaran-instalasi-perairan?keywords=" + number,
                LayananType.Sutt => frontendUrl + "/layanan/pba/sutt?keywords=" + number,
                LayananType.PemanfaatanInstalasiPerairan => frontendUrl + "/layanan/pba/pemanfaatan-instalasi-perairan?keywords=" + number,
                LayananType.Salvage => frontendUrl + "/layanan/pba/salvage?keywords=" + number,
                _ => frontendUrl
            };
        }

        private string GetTitle(InvoiceGeneratedEvent nEvent)
        {
            var layananType = nEvent.LayananType;

            return layananType switch
            {
                LayananType.PembangunanTersus => "Tagihan Pembangunan Tersus Diterbitkan",
                LayananType.PengembanganTersus => "Tagihan Pengembangan Tersus Diterbitkan",
                LayananType.PengoperasianTersus => "Tagihan Pengoperasian Tersus Diterbitkan",
                LayananType.PerpanjanganPengoperasianTersus => "Tagihan Perpanjangan Pengoperasian Tersus Diterbitkan",
                LayananType.PerpanjanganPembangunanTersus => "Tagihan Perpanjangan Pembangunan Tersus Diterbitkan",
                LayananType.PerpanjanganPengembanganTersus => "Tagihan Perpanjangan Pengembangan Tersus Diterbitkan",
                LayananType.PenyesuaianTersus => "Tagihan Penyesuaian Tersus Diterbitkan",

                LayananType.PembangunanTuks => "Tagihan Pembangunan Tuks Diterbitkan",
                LayananType.PengembanganTuks => "Tagihan Pengembangan Tuks Diterbitkan",
                LayananType.PengoperasianTuks => "Tagihan Pengoperasian Tuks Diterbitkan",
                LayananType.PerpanjanganPengoperasianTuks => "Tagihan Perpanjangan Pengoperasian Tuks Diterbitkan",
                LayananType.PerpanjanganPembangunanTuks => "Tagihan Perpanjangan Pembangunan Tuks Diterbitkan",
                LayananType.PerpanjanganPengembanganTuks => "Tagihan Perpanjangan Pengembangan Tuks Diterbitkan",
                LayananType.PenyesuaianTuks => "Tagihan Penyesuaian Tuks Diterbitkan",

                LayananType.KerjaKeruk => "Tagihan Persetujuan Pekerjaan Pengerukan Diterbitkan",
                LayananType.PerpanjanganKerjaKeruk => "Tagihan Sertifikat Perpanjangan Kerja Keruk Diterbitkan",
                LayananType.KerjaReklamasi => "Tagihan Persetujuan Pekerjaan Reklamasi Diterbitkan",
                LayananType.PerpanjanganKerjaReklamasi => "Tagihan Sertifikat Perpanjangan Kerja Reklamasi Diterbitkan",
                LayananType.KerjaKerukReklamasi => "Tagihan Persetujuan Pekerjaan Pengerukan dan Reklamasi Diterbitkan",
                LayananType.PerpanjanganKerjaKerukReklamasi => "Tagihan Sertifikat Perpanjangan Kerja Keruk dan Reklamasi Diterbitkan",

                LayananType.PembangunanInstalasiPerairan => "Tagihan Izin Membangun Bangunan Instalasi di Perairan Diterbitkan",
                LayananType.PembongkaranInstalasiPerairan => "Tagihan Izin Membongkar Bangunan dan/atau Instalasi Diterbitkan",
                LayananType.Sutt => "Tagihan Izin Membangun Kabel Saluran Udara atau SUTT atau Jembatan di atas Perairan Diterbitkan",
                LayananType.PemanfaatanInstalasiPerairan => "Tagihan Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan dan/atau Instalasi di Perairan Diterbitkan",
                LayananType.Salvage => "Tagihan Sertifikat Standar Kegiatan Salvage dan/atau Pekerjaan Bawah Air Diterbitkan",
                _ => "Tagihan Diterbitkan"
            };
        }
    }
}
