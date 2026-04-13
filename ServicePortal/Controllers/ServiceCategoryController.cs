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
using System.IO;
using System.Linq;
using System.Linq.Dynamic.Core;
using System.Threading.Tasks;

namespace ServicePortal.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/service-category")]
    [Authorize(Policy = "Bearer")]
    public class ServiceCategoryController : CrudControllerAsync<ServiceCategory, long>
    {
        private readonly ILogger<ServiceCategoryController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly PortalUploadController uploadController;

        public ServiceCategoryController(
            PortalDbContext dbContext,
            ILogger<ServiceCategoryController> logger,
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
        public override Task<IList<ServiceCategory>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<ServiceCategory> GetAsync(long id)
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
        public async Task<IList<ServiceCategory>> GetAllPublishedAsync()
        {
            var models = dbContext.Set<ServiceCategory>()
                .Where(e => e.IsPublished == true);

            models = await ApplyQueryAsync(models);
            models = ApplyPageAndSort(models);

            return await models.ToListAsync();
        }

        [HttpGet("published/count")]
        [AllowAnonymous]
        public async Task<long> CountPublishedAsync()
        {
            var models = dbContext.Set<ServiceCategory>()
                .Where(e => e.IsPublished == true);

            models = await ApplyQueryAsync(models);

            return await models.CountAsync();
        }

        [HttpGet("{id}/published")]
        [AllowAnonymous]
        public async Task<ServiceCategory> GetPublishedByIdAsync(long id)
        {
            var models = dbContext.Set<ServiceCategory>()
                .Where(e => e.IsPublished == true && e.Id == id)
                .SingleOrDefaultAsync();

            return await models;
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> PostAsync([FromBody] ServiceCategory model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> PutAsync([FromBody] ServiceCategory model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }

        [HttpPost("upload")]
        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public async Task<Upload> Upload([FromForm] UploadFileDto model)
        {
            var upload = await uploadController.UploadFileAsync(model);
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

        protected override Task<IQueryable<ServiceCategory>> ApplyQueryAsync(IQueryable<ServiceCategory> query)
        {
            query = query
                .Include(e => e.Icon);
            
            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.Name, "%" + keywords + "%"));

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}