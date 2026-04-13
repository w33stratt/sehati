using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using MicrovacWebCore.Security;
using Model.Dto;
using Model.Layanan.TUKS.Pengembangan.Dto;
using Model.Report;
using Newtonsoft.Json;
using ServiceDocument.Services;
using System;
using System.Threading.Tasks;

namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/tuks/pengembangan")]
    [ApiKey]
    public class PengembanganTuksReportController : ControllerBase
    {
        private readonly ILogger<PengembanganTuksReportController> logger;
        private readonly IReportService reportService;

        public PengembanganTuksReportController(
            ILogger<PengembanganTuksReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("berita-acara")]
        public async Task<FileStreamResult> GenerateBeritaAcaraPengembanganTuksAsync(
          [FromBody] PengembanganTuksGenerateBeritaAcaraRequestDto model,
          [FromQuery] int type
        )
        {
            Console.WriteLine(JsonConvert.SerializeObject(model));
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("tuks-pengembangan-ba", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GeneratePengembanganTuksInvoiceAsync(
            [FromBody] ReportInvoiceDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("invoice", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GeneratePengembanganTuksPermitAsync(
            [FromBody] PengembanganTuksGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("tuks-pengembangan-permit", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("receipt")]
        public async Task<FileStreamResult> GeneratePengembanganTuksReceiptAsync(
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
