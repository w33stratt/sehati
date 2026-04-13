
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Security;
using Model.Layanan.TERSUS.Pengoperasian.Dto;
using Model.Report;
using Newtonsoft.Json;
using ServiceDocument.Services;
using System;
using System.Threading.Tasks;

namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/tersus/pengoperasian")]
    [ApiKey]
    public class PengoperasianTersusReportController : ControllerBase
    {
        private readonly ILogger<PengoperasianTersusReportController> logger;
        private readonly IReportService reportService;

        public PengoperasianTersusReportController(
            ILogger<PengoperasianTersusReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("berita-acara")]
        public async Task<FileStreamResult> GenerateBeritaAcaraPengoperasianTersusAsync(
          [FromBody] PengoperasianTersusGenerateBeritaAcaraRequestDto model,
          [FromQuery] int type
        )
        {
            Console.WriteLine(JsonConvert.SerializeObject(model));
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("tersus-pengoperasian-ba", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GeneratePengoperasianTersusPermitAsync(
            [FromBody] PengoperasianTersusGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("tersus-pengoperasian-permit", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("receipt")]
        public async Task<FileStreamResult> GeneratePengoperasianTersusReceiptAsync(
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
