using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ServicePortal.Services;
using System.Threading.Tasks;

namespace ServicePortal.Controllers
{

    [Produces("application/json")]
    [Route("api/v1/[controller]")]
    [Authorize(Policy = "Bearer")]
    public class SupersetController : ControllerBase
    {
        private readonly SupersetService supersetService;

        public SupersetController(SupersetService supersetService)
        {
            this.supersetService = supersetService;
        }

        [HttpGet("token/dashboard/{dashboardId}")]
        [Authorize(Policy = "ExceptCompany")]
        public async Task<string> GetGuestTokenAsync(string dashboardId)
        {
            return await supersetService.GetGuestToken(dashboardId);
        }
    }
}
