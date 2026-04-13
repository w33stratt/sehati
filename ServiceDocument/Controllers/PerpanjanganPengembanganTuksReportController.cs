using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using MicrovacWebCore.Security;
using Model.Layanan.TUKS.PerpanjanganPengembangan.Dto;
using Model.Report;
using ServiceDocument.Services;
using System.Threading.Tasks;

namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/tuks/perpanjangan/pengembangan")]
    [ApiKey]
    public class PerpanjanganPengembanganTuksReportController : ControllerBase
    {
        private readonly ILogger<PerpanjanganPengembanganTuksReportController> logger;
        private readonly IReportService reportService;

        public PerpanjanganPengembanganTuksReportController(
            ILogger<PerpanjanganPengembanganTuksReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("berita-acara")]
        public async Task<FileStreamResult> GenerateBeritaAcaraPerpanjanganPengembanganTuksAsync(
          [FromBody] PerpanjanganPengembanganTuksGenerateBeritaAcaraRequestDto model,
          [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("tuks-perpanjangan-pengembangan-ba", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GeneratePerpanjanganPengembanganTuksInvoiceAsync(
            [FromBody] ReportInvoiceDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("invoice", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GeneratePerpanjanganPengembanganTuksPermitAsync(
            [FromBody] PerpanjanganPengembanganTuksGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("tuks-perpanjangan-pengembangan-permit", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("receipt")]
        public async Task<FileStreamResult> GeneratePerpanjanganPengembanganTuksReceiptAsync(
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
