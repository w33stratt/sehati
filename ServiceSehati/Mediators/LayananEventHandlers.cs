using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Notification;
using Model.Notification.Dto;
using Model.Task;
using ServiceSehati.Services.Interfaces;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;

namespace ServiceSehati.Mediators
{
    public class BaseLayananEventHandler<T> where T : class, ILayananEvent, new()
    {
        protected string eventName;
        protected NotificationType notificationType;
        protected readonly IConfiguration configuration;
        protected readonly ILayananNotificationService layananNotificationService;

        public BaseLayananEventHandler(
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
        )
        {
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public virtual async Task Handle(T nEvent, CancellationToken cancellationToken)
        {
            List<string> emails = nEvent.Company != null && !(string.IsNullOrWhiteSpace(nEvent.Company.Email))
                ? [nEvent.Company.Email]
                : [];

            List<string> phoneNumbers = nEvent.Company != null && !(string.IsNullOrWhiteSpace(nEvent.Company.PhoneNumber))
                ? [nEvent.Company.PhoneNumber]
                : [];

            var notification = new NotificationDto
            {
                Type = notificationType,
                Emails = emails,
                PhoneNumbers = phoneNumbers,
                Payload = new Dictionary<string, string>
                {
                    { "Number", nEvent.Number },
                    { "EventName", eventName },
                    { "Title", GetLayananTitle(nEvent) },
                    { "Url", GetLayananUrl(nEvent) },
                    { "Nib", nEvent.Company?.Nib }
                }
            };

            await layananNotificationService.SendEventAsync(notification);
        }

        protected virtual string GetLayananUrl(T nEvent)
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

                LayananType.Siukak => frontendUrl + "/layanan/siukak/permit?keywords=" + number,
                LayananType.Rso => frontendUrl + "/layanan/rso?keywords=" + number,
                LayananType.PemanfaatanGarisPantai => frontendUrl + "/layanan/garis-pantai/pemanfaatan?keywords=" + number,

                LayananType.Eblanko => frontendUrl + "/layanan/eblanko/permit?keywords=" + number,
                _ => frontendUrl
            };
        }

        protected virtual string GetLayananTitle(T nEvent)
        {
            var layananType = nEvent.LayananType;

            return layananType switch
            {
                LayananType.BaPembangunanTersus => string.Format("Berita Acara Pembangunan Tersus {0}", eventName),
                LayananType.BaPengembanganTersus => string.Format("Berita Acara Pengembangan Tersus {0}", eventName),
                LayananType.BaPengoperasianTersus => string.Format("Berita Acara Pengoperasian Tersus {0}", eventName),
                LayananType.BaPerpanjanganPengoperasianTersus => string.Format("Berita Acara Perpanjangan Pengoperasian Tersus {0}", eventName),
                LayananType.BaPerpanjanganPembangunanTersus => string.Format("Berita Acara Perpanjangan Pembangunan Tersus {0}", eventName),
                LayananType.BaPerpanjanganPengembanganTersus => string.Format("Berita Acara Perpanjangan Pengembangan Tersus {0}", eventName),
                LayananType.BaPenyesuaianTersus => string.Format("Berita Acara Penyesuaian Tersus {0}", eventName),
                LayananType.PembangunanTersus => string.Format("Pembangunan Tersus {0}", eventName),
                LayananType.PengembanganTersus => string.Format("Pengembangan Tersus {0}", eventName),
                LayananType.PengoperasianTersus => string.Format("Pengoperasian Tersus {0}", eventName),
                LayananType.PerpanjanganPengoperasianTersus => string.Format("Perpanjangan Pengoperasian Tersus {0}", eventName),
                LayananType.PerpanjanganPembangunanTersus => string.Format("Perpanjangan Pembangunan Tersus {0}", eventName),
                LayananType.PerpanjanganPengembanganTersus => string.Format("Perpanjangan Pengembangan Tersus {0}", eventName),
                LayananType.PenyesuaianTersus => string.Format("Penyesuaian Tersus {0}", eventName),

                LayananType.BaPembangunanTuks => string.Format("Berita Acara Pembangunan Tuks {0}", eventName),
                LayananType.BaPengembanganTuks => string.Format("Berita Acara Pengembangan Tuks {0}", eventName),
                LayananType.BaPengoperasianTuks => string.Format("Berita Acara Pengoperasian Tuks {0}", eventName),
                LayananType.BaPerpanjanganPengoperasianTuks => string.Format("Berita Acara Perpanjangan Pengoperasian Tuks {0}", eventName),
                LayananType.BaPerpanjanganPembangunanTuks => string.Format("Berita Acara Perpanjangan Pembangunan Tuks {0}", eventName),
                LayananType.BaPerpanjanganPengembanganTuks => string.Format("Berita Acara Perpanjangan Pengembangan Tuks {0}", eventName),
                LayananType.BaPenyesuaianTuks => string.Format("Berita Acara Penyesuaian Tuks {0}", eventName),
                LayananType.PembangunanTuks => string.Format("Pembangunan Tuks {0}", eventName),
                LayananType.PengembanganTuks => string.Format("Pengembangan Tuks {0}", eventName),
                LayananType.PengoperasianTuks => string.Format("Pengoperasian Tuks {0}", eventName),
                LayananType.PerpanjanganPengoperasianTuks => string.Format("Perpanjangan Pengoperasian Tuks {0}", eventName),
                LayananType.PerpanjanganPembangunanTuks => string.Format("Perpanjangan Pembangunan Tuks {0}", eventName),
                LayananType.PerpanjanganPengembanganTuks => string.Format("Perpanjangan Pengembangan Tuks {0}", eventName),
                LayananType.PenyesuaianTuks => string.Format("Penyesuaian Tuks {0}", eventName),

                LayananType.KerjaKeruk => string.Format("Persetujuan Pekerjaan Pengerukan {0}", eventName),
                LayananType.PerpanjanganKerjaKeruk => string.Format("Sertifikat Perpanjangan Kerja Keruk {0}", eventName),
                LayananType.KerjaReklamasi => string.Format("Persetujuan Pekerjaan Reklamasi {0}", eventName),
                LayananType.PerpanjanganKerjaReklamasi => string.Format("Sertifikat Perpanjangan Kerja Reklamasi {0}", eventName),
                LayananType.KerjaKerukReklamasi => string.Format("Persetujuan Pekerjaan Pengerukan dan Reklamasi {0}", eventName),
                LayananType.PerpanjanganKerjaKerukReklamasi => string.Format("Sertifikat Perpanjangan Kerja Keruk dan Reklamasi {0}", eventName),

                LayananType.PembangunanInstalasiPerairan => string.Format("Izin Membangun Bangunan Instalasi di Perairan {0}", eventName),
                LayananType.PembongkaranInstalasiPerairan => string.Format("Izin Membongkar Bangunan dan/atau Instalasi {0}", eventName),
                LayananType.Sutt => string.Format("Izin Membangun Kabel Saluran Udara atau SUTT atau Jembatan di atas Perairan {0}", eventName),
                LayananType.PemanfaatanInstalasiPerairan => string.Format("Izin Perpanjangan Jangka Waktu Pemanfaatan Bangunan dan/atau Instalasi di Perairan {0}", eventName),
                LayananType.Salvage => string.Format("Sertifikat Standar Kegiatan Salvage dan/atau Pekerjaan Bawah Air {0}", eventName),

                LayananType.Siukak => string.Format("SIUKAK {0}", eventName),
                LayananType.Rso => string.Format("RSO {0}", eventName),
                LayananType.PemanfaatanGarisPantai => string.Format("Pemanfaatan Garis Pantai {0}", eventName),

                LayananType.Eblanko => string.Format("Eblanko {0}", eventName),
                _ => string.Format("Permohonan {0}", eventName)
            };
        }
    }

    public class LayananSubmittedEventHandler : BaseLayananEventHandler<LayananSubmittedEvent>, INotificationHandler<LayananSubmittedEvent>
    {
        public LayananSubmittedEventHandler(
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
            ) : base(configuration, layananNotificationService)
        {
            eventName = "Diajukan";
            notificationType = NotificationType.Email | NotificationType.Whatsapp | NotificationType.Inbox;
        }

        public override async Task Handle(LayananSubmittedEvent nEvent, CancellationToken cancellationToken)
        {
            await base.Handle(nEvent, cancellationToken);
        }
    }

    public class LayananApprovedEventHandler : BaseLayananEventHandler<LayananApprovedEvent>, INotificationHandler<LayananApprovedEvent>
    {
        public LayananApprovedEventHandler(
            IConfiguration configuration,
              ILayananNotificationService layananNotificationService
            ) : base(configuration, layananNotificationService)
        {
            eventName = "Diterbitkan";
            notificationType = NotificationType.Email | NotificationType.Whatsapp | NotificationType.Inbox;
        }

        public override async Task Handle(LayananApprovedEvent nEvent, CancellationToken cancellationToken)
        {
            await base.Handle(nEvent, cancellationToken);
        }
    }

    public class LayananRevisedEventHandler : BaseLayananEventHandler<LayananRevisedEvent>, INotificationHandler<LayananRevisedEvent>
    {
        public LayananRevisedEventHandler(
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
            ) : base(configuration, layananNotificationService)
        {
            eventName = "Direvisi";
            notificationType = NotificationType.Email | NotificationType.Whatsapp | NotificationType.Inbox;
        }

        public override async Task Handle(LayananRevisedEvent nEvent, CancellationToken cancellationToken)
        {
            await base.Handle(nEvent, cancellationToken);
        }
    }

    public class LayananRejectedEventHandler : BaseLayananEventHandler<LayananRejectedEvent>, INotificationHandler<LayananRejectedEvent>
    {
        public LayananRejectedEventHandler(
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
            ) : base(configuration, layananNotificationService)
        {
            eventName = "Ditolak";
            notificationType = NotificationType.Email | NotificationType.Whatsapp | NotificationType.Inbox;
        }

        public override async Task Handle(LayananRejectedEvent nEvent, CancellationToken cancellationToken)
        {
            await base.Handle(nEvent, cancellationToken);
        }
    }
}

