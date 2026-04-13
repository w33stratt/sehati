using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using Model.Layanan.PemanfaatanInstalasiPerairan.Dto;
using Model.Report;
using ServiceDocument.Services;
using System.Threading.Tasks;
using MicrovacWebCore.Security;

// # jangka waktu pemanfaatan instalasi (documents)
namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/pba/pemanfaatan-instalasi")]
    [ApiKey]
    public class PemanfaatanInstalasiPerairanReportController : ControllerBase
    {
        private readonly ILogger<PemanfaatanInstalasiPerairanReportController> logger;
        private readonly IReportService reportService;

        public PemanfaatanInstalasiPerairanReportController(
            ILogger<PemanfaatanInstalasiPerairanReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GeneratePemanfaatanInstalasiPerairanPermitAsync(
            [FromBody] PemanfaatanInstalasiPerairanGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            string jsreportTemplate = "izin-perpanjangan-jangka-waktu";
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render(jsreportTemplate, model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GeneratePemanfaatanInstalasiPerairanInvoiceAsync(
            [FromBody] ReportInvoiceDto model,
            [FromQuery] int type
        )
        {
            string jsreportTemplate = "invoice";
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render(jsreportTemplate, model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("receipt")]
        public async Task<FileStreamResult> GeneratePemanfaatanInstalasiPerairanReceiptAsync(
            [FromBody] ReportReceiptDto model,
            [FromQuery] int type
        )
        {
            string jsreportTemplate = "receipt";
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render(jsreportTemplate, model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

    }
}
