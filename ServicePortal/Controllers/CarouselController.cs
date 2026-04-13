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
    [Route("api/v1/[controller]")]
    [Authorize(Policy = "Bearer")]
    public class CarouselController : CrudControllerAsync<Carousel, long>
    {
        private readonly ILogger<CarouselController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly PortalUploadController uploadController;

        public CarouselController(
            PortalDbContext dbContext,
            ILogger<CarouselController> logger,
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
        public override Task<IList<Carousel>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<Carousel> GetAsync(long id)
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
        public async Task<IList<Carousel>> GetAllPublishedAsync()
        {
            var query = dbContext.Set<Carousel>()
                .Where(e => e.IsPublished == true);

            query = await ApplyQueryAsync(query);
            query = ApplyPageAndSort(query);

            var carousels = await query.ToListAsync();
            return carousels;
        }

        [HttpGet("{id}/published")]
        [AllowAnonymous]
        public async Task<Carousel> GetPublishedByIdAsync(long id)
        {
            var query = dbContext.Set<Carousel>()
                .Where(e => e.Id == id && e.IsPublished == true);
            query = await ApplyQueryAsync(query);
            var carousel = await query.FirstAsync();
            return carousel;
        }

        [HttpGet("published/count")]
        [AllowAnonymous]
        public async Task<long> CountPublishedAsync()
        {
            var models = dbContext.Set<Carousel>()
                .Where(e => e.IsPublished == true);
            models = await ApplyQueryAsync(models);
            return await models.CountAsync();
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override async Task<long> PostAsync([FromBody] Carousel model)
        {
            var result = await base.PostAsync(model);
            return result;
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override async Task<long> PutAsync([FromBody] Carousel model)
        {
            var result = await base.PutAsync(model);
            return result;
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
            var upload = await uploadController.UploadImageAsync(UploadType.CarouselImage, model.File);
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

        protected override Task<IQueryable<Carousel>> ApplyQueryAsync(IQueryable<Carousel> query)
        {
            query = query
                .Include(e => e.Image);

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrEmpty(keywords))
                query = query
                    .Where(e => EF.Functions.ILike(e.Title, "%" + keywords + "%"));

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
