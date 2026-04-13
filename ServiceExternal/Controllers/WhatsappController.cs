using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using MicrovacWebCore.Helpers;
using MicrovacWebCore.Security;
using Model.Whatsapp;
using ServiceExternal.Services;
using System;
using System.Threading.Tasks;

namespace ServiceExternal.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/whatsapp")]
    public class WhatsappController : ControllerBase
    {
        private readonly ILogger<WhatsappController> logger;
        private readonly IWhatsappService whatsappService;

        public WhatsappController(
            ILogger<WhatsappController> logger,
            IWhatsappService whatsappService
        )
        {
            this.logger = logger;
            this.whatsappService = whatsappService;
        }

        [HttpPost("send-message")]
        [ApiKey]
        public async Task<bool> GetBillingStatusAsync([FromBody] SendWhatsappMessageRequestDto model)
        {
            // TODO: HARDCODE!!!! PLEASE CHANGE!!!!
            model.ToNumber = "628999911571";
            var result = await whatsappService.SendMessageAsync(model);
            return result;
        }
    }
}
