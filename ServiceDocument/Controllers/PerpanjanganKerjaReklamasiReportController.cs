using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using Model.Layanan.KerjaReklamasi.Dto;
using Model.Report;
using ServiceDocument.Services;
using System.Threading.Tasks;
using MicrovacWebCore.Security;

// # PJ Reklamasi (documents)
namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/reklamasi/perpanjangan")]
    [ApiKey]
    public class PerpanjanganKerjaReklamasiReportController : ControllerBase
    {
        private readonly ILogger<PerpanjanganKerjaReklamasiReportController> logger;
        private readonly IReportService reportService;

        public PerpanjanganKerjaReklamasiReportController(
            ILogger<PerpanjanganKerjaReklamasiReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GeneratePerpanjanganKerjaReklamasiPermitAsync(
            [FromBody] KerjaReklamasiGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            string jsreportTemplate = "sertifikat-perpanjangan-kerja-reklamasi";
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render(jsreportTemplate, model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GeneratePerpanjanganKerjaReklamasiInvoiceAsync(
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
        public async Task<FileStreamResult> GeneratePerpanjanganKerjaReklamasiReceiptAsync(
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
