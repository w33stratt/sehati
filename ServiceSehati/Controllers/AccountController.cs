using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using MicrovacWebCore.Exceptions;
using MicrovacWebCore.Helpers;
using MicrovacWebCore.Security;
using Model;
using Model.Common.Dto;
using ServiceSehati.Data;
using ServiceSehati.Security;
using ServiceSehati.Services;
using ServiceSehati.Services.Interfaces;
using System;
using System.IdentityModel.Tokens.Jwt;
using System.Linq;
using System.Linq.Dynamic.Core;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/account")]
    [Authorize(Policy  = "Bearer")]
    public class AccountController : ControllerBase
    {
        private readonly SehatiDbContext dbContext;
        private readonly ILogger<AccountController> logger;

        private readonly UserManager<SehatiUser> userManager;
        private readonly RoleManager<IdentityRole> roleManager;

        private readonly TokenAuthOption tokenOptions;
        private readonly SehatiJwtGeneratorService jwtGeneratorService;

        private readonly IJobService jobService;
        private readonly DjplKeycloakService djplKeycloakService;
        private readonly SehatiUserController sehatiUserController;
        private readonly string enviroment;

        public AccountController(
            SehatiDbContext dbContext,
            ILogger<AccountController> logger,
            UserManager<SehatiUser> userManager,
            RoleManager<IdentityRole> roleManager,
            IOptions<TokenAuthOption> tokenOptions,
            SehatiJwtGeneratorService jwtGeneratorService,
            IJobService jobService,
            DjplKeycloakService djplKeycloakService,
            SehatiUserController sehatiUserController,
            IConfiguration configuration
            )
        {
            this.dbContext = dbContext;
            this.userManager = userManager;
            this.roleManager = roleManager;

            this.tokenOptions = tokenOptions.Value;
            this.jwtGeneratorService = jwtGeneratorService;

            this.jobService = jobService;
            this.logger = logger;
            this.djplKeycloakService = djplKeycloakService;
            this.sehatiUserController = sehatiUserController;
            this.enviroment = configuration.GetValue<string>("Enviroment") ?? "Development";
        }

        [HttpPost("login")]
        [AllowAnonymous]
        public async Task<IActionResult> LoginAsync([FromBody] LoginSsoDto model)
        {
            var isTokenValid = false;
            var handler = new JwtSecurityTokenHandler();
            var jsonToken = handler.ReadToken(model.AccessToken) as JwtSecurityToken;

            // TODO: FIX AFTER NATARU!!!
            if (enviroment == "Nataru")
            {
                var userName = jsonToken.Payload["preferred_username"] as string;
                if (userName != "admin@admin.com")
                    throw new ForbiddenException();
            }

            UserDto userDto = null;
            if (model.Type == "djpl")
            {
                isTokenValid = await djplKeycloakService.VerifyAccessTokenAsync(model.AccessToken);
                userDto = new UserDto
                {
                    Id = null,
                    FullName = jsonToken.Payload["name"] as string,
                    UserName = jsonToken.Payload["preferred_username"] as string,
                    Email = jsonToken.Payload["email"] as string,
                    DjplUserId = jsonToken.Payload["sub"] as string
                };
            }
            else if (model.Type == "oss")
            {
                // TODO: CHANGE TO OSS
                isTokenValid = await djplKeycloakService.VerifyAccessTokenAsync(model.AccessToken); 
                userDto = new UserDto
                {
                    Id = null,
                    FullName = jsonToken.Payload["name"] as string,
                    UserName = jsonToken.Payload["preferred_username"] as string,
                    Email = jsonToken.Payload["email"] as string,
                    DjplUserId = jsonToken.Payload["sub"] as string
                };
            }

            if (!isTokenValid)
                throw new BadRequestException("Token tidak valid.");

            var user = await dbContext.Set<SehatiUser>()
                .Include(e => e.Employee).ThenInclude(e => e.SatuanKerja)
                .Where(e => e.UserName == userDto.UserName)
                .FirstOrDefaultAsync();

            user ??= await sehatiUserController.CreateNonExistingUserAsync(userDto);

            var requestAt = DateTime.UtcNow;
            var expireSpan = tokenOptions.ExpiresSpan;
            var token = await GetTokenAsync(user, requestAt, expireSpan);

            return Ok(new RequestResult
            {
                Data = new
                {
                    requestAt,
                    expiresIn = expireSpan.TotalSeconds,
                    tokenType = tokenOptions.TokenType,
                    accessToken = token
                }
            });
        }

		[HttpPost("login/service")]
        [AllowAnonymous]
		[ApiKey]
		public async Task<IActionResult> LoginServiceAsync([FromBody] LoginDto model)
		{
			var user = await dbContext.Set<SehatiUser>()
				.Where(e => e.UserName == model.UserName)
				.FirstOrDefaultAsync();

			var requestAt = DateTime.UtcNow;
			var expireSpan = tokenOptions.ExpiresSpan;
			var token = await GetTokenAsync(user, requestAt, expireSpan);

			return Ok(new RequestResult
			{
				Data = new
				{
					requestAt,
					expiresIn = expireSpan.TotalSeconds,
					tokenType = tokenOptions.TokenType,
					accessToken = token
				}
			});
		}

        [HttpGet("test")]
        [AllowAnonymous]
        public async Task Test()
        {
            throw new BadRequestException("Test");
        }

        private async Task<string> GetTokenAsync(SehatiUser user, DateTime currentDate, TimeSpan expireSpan)
        {
            var userClaims = await userManager.GetClaimsAsync(user);

            var id = new ClaimsIdentity(userClaims);
            id.AddClaim(new Claim(ClaimTypes.Email, user.Email));
            id.AddClaim(new Claim(ClaimTypes.NameIdentifier, user.Id));
            
            // Add IP Adresss
            var remoteIpAddress = HttpContext.Connection.RemoteIpAddress.MapToIPv4().ToString();
            if (Request.Headers.ContainsKey("X-Forwarded-For"))
                remoteIpAddress = Request.Headers["X-Forwarded-For"];
            id.AddClaim(new Claim("ip_address", remoteIpAddress));
            id.AddClaim(new Claim("username", user.UserName));
            id.AddClaim(new Claim("full_name", user.FullName));
            if (!string.IsNullOrWhiteSpace(user.FkCompanyId))
                id.AddClaim(new Claim("nib", user.FkCompanyId));
            if (!string.IsNullOrWhiteSpace(user.Employee?.FkSatuanKerjaId))
                id.AddClaim(new Claim("satuan_kerja_id", user.Employee.FkSatuanKerjaId));
            if (!string.IsNullOrWhiteSpace(user.Employee?.SatuanKerja?.Code))
                id.AddClaim(new Claim("satuan_kerja_code", user.Employee.SatuanKerja.Code));
            if (!string.IsNullOrWhiteSpace(user.Employee?.Nip))
                id.AddClaim(new Claim("nip", user.Employee.Nip));
            if (!string.IsNullOrWhiteSpace(user.Employee?.Nik))
                id.AddClaim(new Claim("nik", user.Employee.Nik));

            var expiresIn = currentDate + expireSpan;
            var token = jwtGeneratorService.GenerateToken(expiresIn, id);
            return token;
        }
    }
}
