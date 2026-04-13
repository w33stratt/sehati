using MassTransit.Initializers;
using MediatR;
using Microsoft.Extensions.Configuration;
using Model;
using Model.Layanan;
using Model.Layanan.RSO;
using Model.Layanan.Siukak;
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
    public class SiukakTaskAssignedEventHandler : INotificationHandler<SiukakTaskAssignedEvent>
    {
        private readonly EmployeeController employeeController;
        private readonly IConfiguration configuration;
        private readonly ILayananNotificationService layananNotificationService;

        public SiukakTaskAssignedEventHandler(
            EmployeeController employeeController,
            IConfiguration configuration,
            ILayananNotificationService layananNotificationService
            )
        {
            this.employeeController = employeeController;
            this.configuration = configuration;
            this.layananNotificationService = layananNotificationService;
        }

        public async Task Handle(SiukakTaskAssignedEvent nEvent, CancellationToken cancellationToken)
        {
            var taskName = GetName(nEvent);
            var taskUrl = GetUrl(nEvent);

            List<string> emails;
            List<string> phoneNumbers;

            var nextStatusNumber = (SiukakStatus)nEvent.NextStatusNumber;
            if (nextStatusNumber == SiukakStatus.RequiringNCToBeUploaded)
            {
                emails = [nEvent.Company.Email];
                phoneNumbers = [nEvent.Company.PhoneNumber];
            }
            else
            {
                var taskEmployees = await GetEmployees(nEvent);
                emails = taskEmployees.Select(e => e.Email).ToList();
                phoneNumbers = taskEmployees.Select(e => e.PhoneNumber).ToList();
            }

            if (emails.Count == 0)
                return;

            var notification = new NotificationDto
            {
                Type = NotificationType.Email | NotificationType.Whatsapp,
                Emails = emails,
                PhoneNumbers = phoneNumbers,
                Payload = new Dictionary<string, string>
                {
                    { "Number", nEvent.Number },
                    { "TaskName", taskName },
                    { "Title", taskName },
                    { "Url", taskUrl }
                }
            };

            await layananNotificationService.SendTaskAsync(notification);
            await PostCheckNotification(nEvent);           
        }

        private string GetName(SiukakTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var approvalStatus = nEvent.ApprovalStatus;
            var nextStatusNumber = nEvent.NextStatusNumber;

            if (approvalStatus.HasValue && approvalStatus.Value == ApprovalStatus.Return)
                nextStatusNumber = GetReturnStatusNumber(layananType, nextStatusNumber);

            var nextStatus = (SiukakStatus)nextStatusNumber;
            return nextStatus switch
            {
                SiukakStatus.ApprovedByPtsa => "Verifikasi SIUKAK oleh PTSA",
                SiukakStatus.EvaluatorAssigned => "Penentuan Auditor SIUKAK oleh Kasi",
                SiukakStatus.AuditDateAssigned => "Penentuan Tanggal Audit SIUKAK",
                SiukakStatus.RequiringNCToBeUploaded => "Unggah Dokumen NC SIUKAK",
                SiukakStatus.VerifiedByEvaluator => "Verifikasi SIUKAK oleh Auditor",
                SiukakStatus.ApprovedByKasubdit => "Verifikasi SIUKAK oleh Kasubdit",
                SiukakStatus.ApprovedByDirektur => "Verifikasi SIUKAK oleh Direktur",
                SiukakStatus.ApprovedByKabagHukum => "Verifikasi SIUKAK oleh Kabag Hukum",
                SiukakStatus.PermitNumberAssigned => "Penentuan Nomor Izin SIUKAK",
                SiukakStatus.ApprovedByDirjen => "Persetujuan SIUKAK oleh Dirjen",
                SiukakStatus.SignedByDirjen => "Tanda Tangan Elektronik SIUKAK oleh Dirjen",
                SiukakStatus.Finished => "Penyelesaian SIUKAK",
                _ => "Tugas SIUKAK"
            };
        }

        private string GetCurrentStatusName(SiukakTaskAssignedEvent nEvent)
        {
            var nextStatusNumber = nEvent.NextStatusNumber;
            var currentStatus = (SiukakStatus)nextStatusNumber;
            return currentStatus switch
            {
                SiukakStatus.VerifiedByEvaluator => "Tanggal Audit SIUKAK Telah Ditentukan",
                _ => "Tugas SIUKAK"
            };
        }

        private string GetUrl(SiukakTaskAssignedEvent nEvent)
        {
            var frontendUrl = configuration["FrontendHost"];
            var layananType = nEvent.LayananType;
            var number = nEvent.Number;
            return frontendUrl + "/layanan/siukak/permit?keywords=" + number;
        }

        private async Task<List<Employee>> GetEmployees(SiukakTaskAssignedEvent nEvent)
        {
            var layananType = nEvent.LayananType;
            var satkerCode = nEvent.SatuanKerjaCode;
            var approvalStatus = nEvent.ApprovalStatus;
            var nextStatusNumber = nEvent.NextStatusNumber;

            var isReturn = approvalStatus.HasValue && approvalStatus.Value == ApprovalStatus.Return;
            if (isReturn)
                nextStatusNumber = GetReturnStatusNumber(layananType, nextStatusNumber);

            var nextStatus = (SiukakStatus)nextStatusNumber;
            return nextStatus switch
            {
                SiukakStatus.ApprovedByPtsa => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SiukakPtsa, null),
                SiukakStatus.EvaluatorAssigned => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SiukakKasi, null),
                SiukakStatus.AuditDateAssigned => await employeeController.GetEvaluatorEmployeesByPermitAsync<SiukakEvaluator, Siukak, long>(nEvent.Id),
                SiukakStatus.VerifiedByEvaluator => await employeeController.GetEvaluatorEmployeesByPermitAsync<SiukakEvaluator, Siukak, long>(nEvent.Id),
                SiukakStatus.ApprovedByKasi => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SiukakKasi, null),
                SiukakStatus.ApprovedByKasubdit => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SiukakKasubdit, null),
                SiukakStatus.ApprovedByDirektur => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.SiukakDirektur, null),
                SiukakStatus.ApprovedByKabagHukum => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.KabagHukumHubla, null),
                SiukakStatus.PermitNumberAssigned => await employeeController.GetEvaluatorEmployeesByPermitAsync<SiukakEvaluator, Siukak, long>(nEvent.Id),
                SiukakStatus.ApprovedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                SiukakStatus.SignedByDirjen => await employeeController.GetByRoleAndSatuanKerjaAsync(SehatiRole.DirjenHubla, null),
                SiukakStatus.Finished => await employeeController.GetEvaluatorEmployeesByPermitAsync<SiukakEvaluator, Siukak, long>(nEvent.Id),
                _ => []
            };
        }

        private async Task PostCheckNotification(SiukakTaskAssignedEvent nEvent)
        {
            var nextStatusNumber = nEvent.NextStatusNumber;
            var taskEmployees = nEvent.Employees;
            var taskUrl = GetUrl(nEvent);

            if (nextStatusNumber == (int)SiukakStatus.VerifiedByEvaluator)
            {
                string currentStatusName = GetCurrentStatusName(nEvent);
                var notification = new NotificationDto
                {
                    Type = NotificationType.Email | NotificationType.Whatsapp,
                    Emails = taskEmployees.Select(e => e.Email).ToList(),
                    PhoneNumbers = taskEmployees.Select(e => e.PhoneNumber).ToList(),
                    Payload = new Dictionary<string, string>
                    {
                        { "Number", nEvent.Number },
                        { "TaskName", currentStatusName },
                        { "Title", currentStatusName },
                        { "Url", taskUrl }
                    }
                };

                await layananNotificationService.SendCurrentStatusAsync(notification);
            }
        }

        private int GetReturnStatusNumber(LayananType layananType, int nextStatusNumber)
        {
            switch (layananType)
            {
                case LayananType.Siukak:
                    var siukakNextStatus = (SiukakStatus)nextStatusNumber;
                    return siukakNextStatus switch
                    {
                        SiukakStatus.ApprovedByKasubdit => (int)SiukakStatus.VerifiedByEvaluator,
                        SiukakStatus.ApprovedByDirektur => (int)SiukakStatus.ApprovedByKasi,
                        SiukakStatus.ApprovedByKabagHukum => (int)SiukakStatus.ApprovedByKasubdit,
                        SiukakStatus.PermitNumberAssigned => (int)SiukakStatus.VerifiedByEvaluator,
                        SiukakStatus.InvoiceGenerated => (int)SiukakStatus.ApprovedByKabagHukum,
                        _ => -1
                    };
                default:
                    return -1;
            }
        }
    }
}
