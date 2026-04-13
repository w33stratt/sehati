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
    [Route("api/v1/report/eblanko")]
    [ApiKey]
    public class EblankoReportController : ControllerBase
    {
        private readonly ILogger<EblankoReportController> logger;
        private readonly IReportService reportService;

        public EblankoReportController(
            ILogger<EblankoReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GenerateEblankoInvoiceAsync(
            [FromBody] ReportInvoiceDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("eblanko-invoice", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("receipt")]
        public async Task<FileStreamResult> GenerateEblankoReceiptAsync(
          [FromBody] ReportReceiptDto model,
          [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("receipt", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }
    }
}
