using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using Model.Layanan.Sutt.Dto;
using Model.Report;
using ServiceDocument.Services;
using System.Threading.Tasks;
using MicrovacWebCore.Security;

// # SUTT (documents)
namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/pba/sutt")]
    [ApiKey]
    public class SuttReportController : ControllerBase
    {
        private readonly ILogger<SuttReportController> logger;
        private readonly IReportService reportService;

        public SuttReportController(
            ILogger<SuttReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GenerateSuttPermitAsync(
            [FromBody] SuttGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            string jsreportTemplate = "izin-membangun-kabel-saluran-udara-sutt";
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render(jsreportTemplate, model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GenerateSuttInvoiceAsync(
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
        public async Task<FileStreamResult> GenerateSuttReceiptAsync(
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
