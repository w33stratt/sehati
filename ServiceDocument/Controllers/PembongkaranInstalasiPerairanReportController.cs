using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using Model.Layanan.PembongkaranInstalasiPerairan.Dto;
using Model.Report;
using ServiceDocument.Services;
using System.Threading.Tasks;
using MicrovacWebCore.Security;

// # bongkar instalasi (documents)
namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/pba/pembongkaran-instalasi")]
    [ApiKey]
    public class PembongkaranInstalasiPerairanReportController : ControllerBase
    {
        private readonly ILogger<PembongkaranInstalasiPerairanReportController> logger;
        private readonly IReportService reportService;

        public PembongkaranInstalasiPerairanReportController(
            ILogger<PembongkaranInstalasiPerairanReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GeneratePembongkaranInstalasiPerairanPermitAsync(
            [FromBody] PembongkaranInstalasiPerairanGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            string jsreportTemplate = "izin-membongkar-bangunan";
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render(jsreportTemplate, model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GeneratePembongkaranInstalasiPerairanInvoiceAsync(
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
        public async Task<FileStreamResult> GeneratePembongkaranInstalasiPerairanReceiptAsync(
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
