using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Security;
using Model.Dto;
using ServiceDocument.Services;
using System.Threading.Tasks;

namespace ServiceDocument.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/[controller]")]
    [ApiKey]
    public class EsignController : ControllerBase
    {
        private readonly ILogger<EsignController> logger;
        private readonly IEsignService eSignService;
        private readonly IMapper mapper;

        public EsignController(
            ILogger<EsignController> logger,
            IEsignService eSignService,
            IMapper mapper
        )
        {
            this.logger = logger;
            this.eSignService = eSignService;
            this.mapper = mapper;
        }

        [HttpPost("sign")]
        public async Task<SignDocumentResponseDto> SignAsync([FromForm] SignDocumentRequestDto model)
        {
            using var stream = model.File.OpenReadStream();
            // TODO: HAPUS SETELAH SELESAI DEMO
            model.Nik = "0803202100007062";
            var result = await eSignService.SignAsync(stream, model.Path, model.Nik, model.Passphrase);
            return result;
        }

        [HttpPost("verify")]
        public async Task<VerifyDocumentResponseDto> VerifyAsync([FromForm] VerifyDocumentRequestDto model)
        {
            using var stream = model.File.OpenReadStream();          
            return await eSignService.VerifyAsync(stream, model.FileName);
        }        
    }
}
