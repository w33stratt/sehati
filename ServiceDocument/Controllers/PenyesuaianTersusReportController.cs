using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using MicrovacWebCore.Security;
using Model.Dto;
using Model.Layanan.TERSUS.Penyesuaian;
using Model.Layanan.TERSUS.Penyesuaian.Dto;
using Model.Report;
using Newtonsoft.Json;
using ServiceDocument.Services;
using System;
using System.Threading.Tasks;

namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/tersus/penyesuaian")]
    [ApiKey]
    public class PenyesuaianTersusReportController : ControllerBase
    {
        private readonly ILogger<PenyesuaianTersusReportController> logger;
        private readonly IReportService reportService;

        public PenyesuaianTersusReportController(
            ILogger<PenyesuaianTersusReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("berita-acara")]
        public async Task<FileStreamResult> GenerateBeritaAcaraPenyesuaianTersusAsync(
          [FromBody] PenyesuaianTersusGenerateBeritaAcaraRequestDto model,
          [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var hasGarisPantaiMenjadiTersus = (model.Category & PenyesuaianTersusCategory.GarisPantaiMenjadiTersus) > 0;
            var hasPemindahanAset = (model.Category & PenyesuaianTersusCategory.PemindahanAset) > 0;
            var hasTuksMenjadiTersus = (model.Category & PenyesuaianTersusCategory.TuksMenjadiTersus) > 0;
            var hasPenyesuaian = (model.Category & PenyesuaianTersusCategory.Penyesuaian) > 0;

            if (hasGarisPantaiMenjadiTersus)
            {
                var reportStream = await reportService.Render("tersus-penyesuaian-garis-pantai-ba", model, type);
                return File(reportStream, contentType ?? "application/octet-stream", true);
            }
            else if (hasPemindahanAset)
            {
                var reportStream = await reportService.Render("tersus-penyesuaian-pemindahan-aset-ba", model, type);
                return File(reportStream, contentType ?? "application/octet-stream", true);
            }
            else if (hasTuksMenjadiTersus)
            {
                var reportStream = await reportService.Render("tersus-penyesuaian-tuks-menjadi-tersus-ba", model, type);
                return File(reportStream, contentType ?? "application/octet-stream", true);
            }
            else if (hasPenyesuaian)
            {
                var reportStream = await reportService.Render("tersus-penyesuaian-general-ba", model, type);
                return File(reportStream, contentType ?? "application/octet-stream", true);
            }
            else
            {
                var reportStream = await reportService.Render("tersus-penyesuaian-ba", model, type);
                return File(reportStream, contentType ?? "application/octet-stream", true);
            }
        }

        [HttpPost("invoice")]
        public async Task<FileStreamResult> GeneratePenyesuaianTersusInvoiceAsync(
            [FromBody] ReportInvoiceDto model,
            [FromQuery] int type
        )
        {
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render("invoice", model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GeneratePenyesuaianTersusPermitAsync(
            [FromBody] PenyesuaianTersusGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            var hasGarisPantaiMenjadiTersus = (model.BeritaAcara.Category & PenyesuaianTersusCategory.GarisPantaiMenjadiTersus) > 0;
            var contentType = type == 11 ? "application/pdf" : "text/html";

            if (hasGarisPantaiMenjadiTersus)
            {
                var reportStream = await reportService.Render("tersus-penyesuaian-garis-pantai-permit", model, type);
                return File(reportStream, contentType ?? "application/octet-stream", true);
            }
            else
            {
                var reportStream = await reportService.Render("tersus-penyesuaian-permit", model, type);
                return File(reportStream, contentType ?? "application/octet-stream", true);
            }

        }

        [HttpPost("receipt")]
        public async Task<FileStreamResult> GeneratePenyesuaianTersusReceiptAsync(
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
