
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Security;
using Model.Layanan.TUKS.Pengoperasian.Dto;
using Model.Report;
using Newtonsoft.Json;
using ServiceDocument.Services;
using System;
using System.Threading.Tasks;

namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/tuks/pengoperasian")]
    [ApiKey]
    public class PengoperasianTuksReportController : ControllerBase
    {
        private readonly ILogger<PengoperasianTuksReportController> logger;
        private readonly IReportService reportService;

        public PengoperasianTuksReportController(
            ILogger<PengoperasianTuksReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("berita-acara")]
        public async Task<FileStreamResult> GenerateBeritaAcaraPengoperasianTuksAsync(
          [FromBody] PengoperasianTuksGenerateBeritaAcaraRequestDto model,
          [FromQuery] int type
        )
        {
            Console.WriteLine(JsonConvert.SerializeObject(model));
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("tuks-pengoperasian-ba", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GeneratePengoperasianTuksPermitAsync(
            [FromBody] PengoperasianTuksGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("tuks-pengoperasian-permit", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("receipt")]
        public async Task<FileStreamResult> GeneratePengoperasianTuksReceiptAsync(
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
