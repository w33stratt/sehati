using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using MicrovacWebCore.Security;
using Model.Layanan.RSO.Dto;
using Model.Report;
using ServiceDocument.Services;
using System.Threading.Tasks;

namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/rso")]
    [ApiKey]
    public class RsoReportController : ControllerBase
    {
        private readonly ILogger<RsoReportController> logger;
        private readonly IReportService reportService;

        public RsoReportController(
            ILogger<RsoReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GenerateRsoInvoiceAsync(
            [FromBody] ReportInvoiceDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("invoice", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("receipt")]
        public async Task<FileStreamResult> GenerateRsoReceiptAsync(
          [FromBody] ReportReceiptDto model,
          [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("receipt", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GenerateRsoPermitAsync(
            [FromBody] RsoGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("rso", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }
    }
}
