using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using Model.Report;
using ServiceDocument.Services;
using System.Threading.Tasks;
using MicrovacWebCore.Security;
using Model.Layanan.KerjaKerukReklamasi.Dto;

// # PJ KKPL (documents)
namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/keruk-reklamasi/perpanjangan")]
    [ApiKey]
    public class PerpanjanganKerjaKerukReklamasiReportController : ControllerBase
    {
        private readonly ILogger<PerpanjanganKerjaKerukReklamasiReportController> logger;
        private readonly IReportService reportService;

        public PerpanjanganKerjaKerukReklamasiReportController(
            ILogger<PerpanjanganKerjaKerukReklamasiReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GeneratePerpanjanganKerjaKerukReklamasiPermitAsync(
            [FromBody] KerjaKerukReklamasiGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            string jsreportTemplate = "sertifikat-perpanjangan-kerja-keruk-dan-reklamasi";
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render(jsreportTemplate, model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GeneratePerpanjanganKerjaKerukReklamasiInvoiceAsync(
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
        public async Task<FileStreamResult> GeneratePerpanjanganKerjaKerukReklamasiReceiptAsync(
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
