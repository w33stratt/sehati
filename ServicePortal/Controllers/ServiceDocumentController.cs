using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
using Model.Dto;
using Model.Portal;
using ServicePortal.Data;
using ServicePortal.Services;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServicePortal.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/service-document")]
    [Authorize(Policy = "Bearer")]
    public class ServiceDocumentController : CrudControllerAsync<ServiceDocument, long>
    {
        private readonly ILogger<ServiceDocumentController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly PortalUploadController uploadController;
        private readonly IDocumentService documentService;

        public ServiceDocumentController(
            PortalDbContext dbContext,
            ILogger<ServiceDocumentController> logger,
            IAuthorizationService authorizationService,
            PortalUploadController uploadController,
            IDocumentService documentService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.uploadController = uploadController;
            this.uploadController.uploadPath = "Assets/Portal";
            this.documentService = documentService;
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<IList<ServiceDocument>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<ServiceDocument> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> PostAsync([FromBody] ServiceDocument model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> PutAsync([FromBody] ServiceDocument model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }

        [HttpGet("published")]
        [AllowAnonymous]
        public async Task<IList<ServiceDocument>> GetAllPublishedAsync()
        {
            var models = dbContext.Set<ServiceDocument>()
                .Where(e => e.Service.IsPublished == true);

            models = await ApplyQueryAsync(models);
            models = ApplyPageAndSort(models);

            return await models.ToListAsync();
        }

        [HttpGet("{id}/published")]
        [AllowAnonymous]
        public async Task<ServiceDocument> GetPublishedByIdAsync(long id)
        {
            var result = await dbContext.Set<ServiceDocument>()
              .Where(e => e.Id == id && e.Service.IsPublished == true)
              .SingleOrDefaultAsync();

            return result;
        }

        [HttpPost("upload")]
        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public async Task<Upload> Upload([FromForm] UploadFileDto model)
        {
            var upload = await uploadController.UploadFileAsync(model);
            return upload;
        }

        [HttpGet("download/{folder}/{file}")]
        [ResponseCache(Duration = 3600)]
        [AllowAnonymous]
        public async Task<FileStreamResult> Download(string folder, string file)
        {
            var url = $"{folder}/{file}";
            return await uploadController.DownloadAsync(url, Request.Headers.Range);
        }

        [HttpPost("sign/verify")]
        [AllowAnonymous]
        public async Task<VerifyDocumentResponseDto> VerifyAsync([FromForm] VerifyDocumentRequestDto model)
        {
            var result = await documentService.VerifyAsync(model);
            return result;
        }

        protected override Task<IQueryable<ServiceDocument>> ApplyQueryAsync(IQueryable<ServiceDocument> query)
        {
            query = query
                .Include(e => e.Document)
                .Include(e => e.Service);

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.Title, "%" + keywords + "%"));

            var serviceId = GetQueryString<long?>("serviceId");
            if (serviceId.HasValue)
                query = query.Where(e => e.FkServiceId == serviceId.Value);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
