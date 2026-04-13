using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Security;
using Model.Simponi;
using ServiceSehati.Services;
using System;
using System.Threading.Tasks;

namespace ServiceExternal.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/[controller]")]    
    public class SimponiController : ControllerBase
    {
        private readonly ILogger<SimponiController> logger;
        private readonly ISimponiService simponiService;

        public SimponiController(
            ILogger<SimponiController> logger,
            ISimponiService simponiService
        )
        {
            this.logger = logger;
            this.simponiService = simponiService;
        }

        [HttpPost("billing/status")]
        [ApiKey]
        public async Task<KemenhubSimponiBillingStatusResponseDto> GetBillingStatusAsync([FromBody] KemenhubSimponiBillingStatusRequestDto model)
        {
            var result = await simponiService.GetBillingStatusAsync(model);
            return result;
        }

        [HttpPost("billing/generate")]
        [ApiKey]
        public async Task<KemenhubSimponiPaymentRequestResponseDto> GenerateBillingAsync([FromBody] KemenhubSimponiPaymentRequestDto model)
        {
            var result = await simponiService.GenerateBillingAsync(model);
            return result;
        }        
    }
}
