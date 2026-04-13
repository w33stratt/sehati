using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using MicrovacWebCore.Security;
using Model.Dto;
using Model.Layanan.TERSUS.Pengembangan.Dto;
using Model.Report;
using Newtonsoft.Json;
using ServiceDocument.Services;
using System;
using System.Threading.Tasks;

namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/tersus/pengembangan")]
    [ApiKey]
    public class PengembanganTersusReportController : ControllerBase
    {
        private readonly ILogger<PengembanganTersusReportController> logger;
        private readonly IReportService reportService;

        public PengembanganTersusReportController(
            ILogger<PengembanganTersusReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("berita-acara")]
        public async Task<FileStreamResult> GenerateBeritaAcaraPengembanganTersusAsync(
          [FromBody] PengembanganTersusGenerateBeritaAcaraRequestDto model,
          [FromQuery] int type
        )
        {
            Console.WriteLine(JsonConvert.SerializeObject(model));
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("tersus-pengembangan-ba", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GeneratePengembanganTersusInvoiceAsync(
            [FromBody] ReportInvoiceDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("invoice", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GeneratePengembanganTersusPermitAsync(
            [FromBody] PengembanganTersusGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("tersus-pengembangan-permit", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("receipt")]
        public async Task<FileStreamResult> GeneratePengembanganTersusReceiptAsync(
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
