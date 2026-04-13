using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Security;
using Model.Layanan.KerjaKerukReklamasi.Dto;
using Model.Report;
using ServiceDocument.Services;
using System.Threading.Tasks;

// # KKPL (documents)
namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/keruk-reklamasi/kerja")]
    [ApiKey]
    public class KerjaKerukReklamasiReportController : ControllerBase
    {
        private readonly ILogger<KerjaKerukReklamasiReportController> logger;
        private readonly IReportService reportService;

        public KerjaKerukReklamasiReportController(
            ILogger<KerjaKerukReklamasiReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GenerateKerjaKerukReklamasiPermitAsync(
            [FromBody] KerjaKerukReklamasiGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            string jsreportTemplate = "izin-kegiatan-kerja-keruk-dan-reklamasi";
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render(jsreportTemplate, model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GenerateKerjaKerukReklamasiInvoiceAsync(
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
        public async Task<FileStreamResult> GenerateKerjaKerukReklamasiReceiptAsync(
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
