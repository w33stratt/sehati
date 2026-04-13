using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
using Model.Dto;
using Model.Portal;
using ServicePortal.Data;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServicePortal.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/external-link")]
    [Authorize(Policy = "Bearer")]
    public class ExternalLinkController : CrudControllerAsync<ExternalLink, long>
    {
        private readonly ILogger<ExternalLinkController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly PortalUploadController uploadController;

        public ExternalLinkController(
            PortalDbContext dbContext,
            ILogger<ExternalLinkController> logger,
            IAuthorizationService authorizationService,
            PortalUploadController uploadController
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.uploadController = uploadController;
            this.uploadController.uploadPath = "Assets/Portal";
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<IList<ExternalLink>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<ExternalLink> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [HttpGet("published")]
        [AllowAnonymous]
        public async Task<IList<ExternalLink>> GetAllPublishedAsync()
        {
            var query = dbContext.Set<ExternalLink>()
                .Where(e => e.IsPublished == true);

            query = await ApplyQueryAsync(query);
            query = ApplyPageAndSort(query);

            var externalLinks = await query.ToListAsync();
            return externalLinks;
        }

        [HttpGet("{id}/published")]
        [AllowAnonymous]
        public async Task<ExternalLink> GetPublishedByIdAsync(long id)
        {
            var query = dbContext.Set<ExternalLink>()
                .Where(e => e.Id == id && e.IsPublished == true);
            query = await ApplyQueryAsync(query);
            var externalLink = await query.FirstAsync();
            return externalLink;
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> PostAsync([FromBody] ExternalLink model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> PutAsync([FromBody] ExternalLink model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }

        [HttpPost("image")]
        [HttpPut("image")]
        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public async Task<Upload> UploadImageAsync([FromForm] UploadFileDto model)
        {
            var upload = await uploadController.UploadImageAsync(UploadType.ExternalLinkImage, model.File);
            return upload;
        }

        [HttpGet("image/{folder}/{file}")]
        [AllowAnonymous]
        [ResponseCache(Duration = 3600)]
        public async Task<FileStreamResult> Download(string folder, string file)
        {
            var url = $"{folder}/{file}";
            return await uploadController.DownloadAsync(url, Request.Headers.Range);
        }

        protected override Task<IQueryable<ExternalLink>> ApplyQueryAsync(IQueryable<ExternalLink> query)
        {
            query = query
                .Include(e => e.Image);

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.Name, "%" + keywords + "%"));

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
