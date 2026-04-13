using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
using Model.Portal;
using Model.Dto;
using ServicePortal.Data;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Dynamic.Core;
using System.Threading.Tasks;

namespace ServicePortal.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/[controller]")]
    [Authorize(Policy = "Bearer")]
    public class ServiceController : CrudControllerAsync<Service, long>
    {
        private readonly ILogger<ServiceController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly PortalUploadController uploadController;

        public ServiceController(
            PortalDbContext dbContext,
            ILogger<ServiceController> logger,
            IAuthorizationService authorizationService,
            PortalUploadController portalUploadController
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.uploadController = portalUploadController;
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<IList<Service>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<Service> GetAsync(long id)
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
        public async Task<IList<Service>> GetAllPublishedAsync()
        {
            var models = dbContext.Set<Service>()
                .Where(e => e.IsPublished == true);

            models = await ApplyQueryAsync(models);
            models = ApplyPageAndSort(models);

            return await models.ToListAsync();
        }

        [HttpGet("published/count")]
        [AllowAnonymous]
        public async Task<long> CountPublishedAsync()
        {
            var models = dbContext.Set<Service>()
                .Where(e => e.IsPublished == true);

            models = await ApplyQueryAsync(models);

            return await models.CountAsync();
        }

        [HttpGet("{id}/published")]
        [AllowAnonymous]
        public async Task<Service> GetPublishedByIdAsync(long id)
        {
            var models = dbContext.Set<Service>()
                .Where(e => e.IsPublished == true && e.Id == id)
                .Include(e => e.SatuanKerja)
                .SingleOrDefaultAsync();

            return await models;
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> PostAsync([FromBody] Service model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> PutAsync([FromBody] Service model)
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

        protected override Task<IQueryable<Service>> ApplyQueryAsync(IQueryable<Service> query)
        {
            query = query
                .Include(e => e.ServiceCategory)
                .Include(e => e.SatuanKerja)
                .Include(e => e.Icon);

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.Name, "%" + keywords + "%")
                    || EF.Functions.ILike(e.Description, "%" + keywords + "%")
                    || EF.Functions.ILike(e.ServiceCategory.Name, "%" + keywords + "%"));

            var descriptions = GetQueryString<string>("description");
            if (!string.IsNullOrWhiteSpace(descriptions))
                query = query.Where(e => EF.Functions.ILike(e.Description, "%" + descriptions + "%"));

            var serviceCategoryId = GetQueryString<long?>("serviceCategoryId");
            if (serviceCategoryId.HasValue)
                query = query.Where(e => e.FkServiceCategoryId == serviceCategoryId.Value);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
