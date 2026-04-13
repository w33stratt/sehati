using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using Model.Layanan.KerjaKeruk.Dto;
using Model.Report;
using ServiceDocument.Services;
using System.Threading.Tasks;
using MicrovacWebCore.Security;

// # PJ Keruk (documents)
namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/keruk/perpanjangan")]
    [ApiKey]
    public class PerpanjanganKerjaKerukReportController : ControllerBase
    {
        private readonly ILogger<PerpanjanganKerjaKerukReportController> logger;
        private readonly IReportService reportService;

        public PerpanjanganKerjaKerukReportController(
            ILogger<PerpanjanganKerjaKerukReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GeneratePerpanjanganKerjaKerukPermitAsync(
            [FromBody] KerjaKerukGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            string jsreportTemplate = "sertifikat-perpanjangan-kerja-keruk";
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render(jsreportTemplate, model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GeneratePerpanjanganKerjaKerukInvoiceAsync(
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
        public async Task<FileStreamResult> GeneratePerpanjanganKerjaKerukReceiptAsync(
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
