using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Security;
using Model.Layanan.KerjaKeruk.Dto;
using Model.Layanan.PemanfaatanGarisPantai.Dto;
using Model.Report;
using ServiceDocument.Services;
using System.Threading.Tasks;

// # keruk (documents)
namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/report/garis-pantai/pemanfaatan")]
    [ApiKey]
    public class PemanfaatanGarisPantaiReportController : ControllerBase
    {
        private readonly ILogger<PemanfaatanGarisPantaiReportController> logger;
        private readonly IReportService reportService;

        public PemanfaatanGarisPantaiReportController(
            ILogger<PemanfaatanGarisPantaiReportController> logger,
            IReportService reportService
        )
        {
            this.logger = logger;
            this.reportService = reportService;
        }

        [HttpPost("permit")]
        public async Task<FileStreamResult> GenerateSertifikatStandarPemanfaatanGarisPantaiPermitAsync(
            [FromBody] PemanfaatanGarisPantaiGeneratePermitRequestDto model,
            [FromQuery] int type
        )
        {
            string jsreportTemplate = "pemanfaatan-garis-pantai";
            var contentType = type == 11 ? "application/pdf" : "text/html";
            var reportStream = await reportService.Render(jsreportTemplate, model, type);
            return File(reportStream, contentType ?? "application/octet-stream", true);
        }
    }
}
