using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using MicrovacWebCore.Security;
using Model.Layanan.Siukak.Dto;
using Model.Report;
using ServiceDocument.Services;
using System.Threading.Tasks;

namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/siukak")]
    [ApiKey]
    public class SiukakReportController : ControllerBase
    {
        private readonly ILogger<SiukakReportController> logger;
        private readonly IReportService reportService;

        public SiukakReportController(
            ILogger<SiukakReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("evaluation/invoice")]
        public async Task<FileStreamResult> GenerateSiukakEvaluationInvoiceAsync(
            [FromBody] ReportInvoiceDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("invoice", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("evaluation/receipt")]
        public async Task<FileStreamResult> GenerateSiukakEvaluationReceiptAsync(
          [FromBody] ReportReceiptDto model,
          [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("receipt", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GenerateSiukakInvoiceAsync(
            [FromBody] ReportInvoiceDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("invoice", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("receipt")]
        public async Task<FileStreamResult> GenerateSiukakReceiptAsync(
          [FromBody] ReportReceiptDto model,
          [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("receipt", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GenerateSiukakPermitAsync(
            [FromBody] SiukakGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("siukak", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }
    }
}
