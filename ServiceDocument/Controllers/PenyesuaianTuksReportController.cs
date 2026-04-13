using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using MicrovacWebCore.Security;
using Model.Dto;
using Model.Layanan.TUKS.Penyesuaian;
using Model.Layanan.TUKS.Penyesuaian.Dto;
using Model.Report;
using Newtonsoft.Json;
using ServiceDocument.Services;
using System;
using System.Threading.Tasks;

namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/tuks/penyesuaian")]
    [ApiKey]
    public class PenyesuaianTuksReportController : ControllerBase
    {
        private readonly ILogger<PenyesuaianTuksReportController> logger;
        private readonly IReportService reportService;

        public PenyesuaianTuksReportController(
            ILogger<PenyesuaianTuksReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("berita-acara")]
        public async Task<FileStreamResult> GenerateBeritaAcaraPenyesuaianTuksAsync(
          [FromBody] PenyesuaianTuksGenerateBeritaAcaraRequestDto model,
          [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var hasGarisPantaiMenjadiTuks = (model.Category & PenyesuaianTuksCategory.GarisPantaiMenjadiTuks) > 0;
            var hasPemindahanAset = (model.Category & PenyesuaianTuksCategory.PemindahanAset) > 0;
            var hasPenyesuaian = (model.Category & PenyesuaianTuksCategory.Penyesuaian) > 0;
            var hasTersusMenjadiTuks = (model.Category & PenyesuaianTuksCategory.TersusMenjadiTuks) > 0;

            if (hasGarisPantaiMenjadiTuks)
            {
                var reportStream = await reportService.Render("tuks-penyesuaian-garis-pantai-ba", model, type);
                return File(reportStream, contentType ?? "application/octet-stream", true);
            }
            else if (hasPemindahanAset)
            {
                var reportStream = await reportService.Render("tuks-penyesuaian-pemindahan-aset-ba", model, type);
                return File(reportStream, contentType ?? "application/octet-stream", true);
            }
            else if (hasTersusMenjadiTuks)
            {
                var reportStream = await reportService.Render("tuks-penyesuaian-tersus-menjadi-tuks-ba", model, type);
                return File(reportStream, contentType ?? "application/octet-stream", true);
            }
            else if (hasPenyesuaian)
            {
                var reportStream = await reportService.Render("tuks-penyesuaian-general-ba", model, type);
                return File(reportStream, contentType ?? "application/octet-stream", true);
            }
            else
            {
                var reportStream = await reportService.Render("tuks-penyesuaian-ba", model, type);
                return File(reportStream, contentType ?? "application/octet-stream", true);
            }
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GeneratePenyesuaianTuksInvoiceAsync(
            [FromBody] ReportInvoiceDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("invoice", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GeneratePenyesuaianTuksPermitAsync(
            [FromBody] PenyesuaianTuksGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            var hasGarisPantaiMenjadiTuks = (model.BeritaAcara.Category & PenyesuaianTuksCategory.GarisPantaiMenjadiTuks) > 0;
            var contentType = type == 11 ? "application/pdf" : "text/html";

            if (hasGarisPantaiMenjadiTuks)
            {
                var reportStream = await reportService.Render("tuks-penyesuaian-garis-pantai-permit", model, type);
                return File(reportStream, contentType ?? "application/octet-stream", true);
            }
            else
            {
                var reportStream = await reportService.Render("tuks-penyesuaian-permit", model, type);
                return File(reportStream, contentType ?? "application/octet-stream", true);
            }
        }

        [HttpPost("receipt")]
        public async Task<FileStreamResult> GeneratePenyesuaianTuksReceiptAsync(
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
