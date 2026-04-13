using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Security;
using Model.Layanan.KerjaKeruk.Dto;
using Model.Report;
using ServiceDocument.Services;
using System.Threading.Tasks;

// # keruk (documents)
namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/keruk/kerja")]
    [ApiKey]
    public class KerjaKerukReportController : ControllerBase
    {
        private readonly ILogger<KerjaKerukReportController> logger;
        private readonly IReportService reportService;

        public KerjaKerukReportController(
            ILogger<KerjaKerukReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GenerateSertifikatStandarKerjaKerukPermitAsync(
            [FromBody] KerjaKerukGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            string jsreportTemplate = "izin-kegiatan-kerja-keruk";
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render(jsreportTemplate, model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GenerateSertifikatStandarKerjaKerukInvoiceAsync(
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
        public async Task<FileStreamResult> GenerateSertifikatStandarKerjaKerukReceiptAsync(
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
