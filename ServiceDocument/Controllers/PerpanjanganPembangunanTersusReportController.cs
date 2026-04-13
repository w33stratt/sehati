using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using MicrovacWebCore.Security;
using Model.Layanan.TERSUS.PerpanjanganPembangunan.Dto;
using Model.Report;
using ServiceDocument.Services;
using System.Threading.Tasks;

namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/tersus/perpanjangan/pembangunan")]
    [ApiKey]
    public class PerpanjanganPembangunanTersusReportController : ControllerBase
    {
        private readonly ILogger<PerpanjanganPembangunanTersusReportController> logger;
        private readonly IReportService reportService;

        public PerpanjanganPembangunanTersusReportController(
            ILogger<PerpanjanganPembangunanTersusReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("berita-acara")]
        public async Task<FileStreamResult> GenerateBeritaAcaraPerpanjanganPembangunanTersusAsync(
          [FromBody] PerpanjanganPembangunanTersusGenerateBeritaAcaraRequestDto model,
          [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("tersus-perpanjangan-pembangunan-ba", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GeneratePerpanjanganPembangunanTersusInvoiceAsync(
            [FromBody] ReportInvoiceDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("invoice", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GeneratePerpanjanganPembangunanTersusPermitAsync(
            [FromBody] PerpanjanganPembangunanTersusGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("tersus-perpanjangan-pembangunan-permit", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("receipt")]
        public async Task<FileStreamResult> GeneratePerpanjanganPembangunanTersusReceiptAsync(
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
