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
    public class TutorialController : CrudControllerAsync<Tutorial, long>
    {
        private readonly ILogger<TutorialController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly PortalUploadController uploadController;

        public TutorialController(
            PortalDbContext dbContext,
            ILogger<TutorialController> logger,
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
        public override Task<IList<Tutorial>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<Tutorial> GetAsync(long id)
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
        public async Task<IList<Tutorial>> GetAllPublishedAsync()
        {
            var tutorial = dbContext.Set<Tutorial>()
                .Where(e => e.IsPublished == true);

            tutorial = await ApplyQueryAsync(tutorial);

            return await tutorial.ToListAsync();
        }

        [HttpGet("published/count")]
        [AllowAnonymous]
        public async Task<long> CountPublishedAsync()
        {
            var tutorial = dbContext.Set<Tutorial>()
                .Where(e => e.IsPublished == true);

            tutorial = await ApplyQueryAsync(tutorial);

            return await tutorial.CountAsync();
        }

        [HttpGet("{id}/published")]
        [AllowAnonymous]
        public async Task<Tutorial> GetPublishedByIdAsync(long id)
        {
            var tutorial = dbContext.Set<Tutorial>()
                .Where(e => e.IsPublished == true && e.Id == id)
                .SingleOrDefaultAsync();

            return await tutorial;
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> PostAsync([FromBody] Tutorial model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> PutAsync([FromBody] Tutorial model)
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
        
        [HttpGet("download/{folder}/{file}")]
        [ResponseCache(Duration = 3600)]
        [AllowAnonymous]
        public async Task<FileStreamResult> Download(string folder, string file)
        {
            var url = $"{folder}/{file}";
            return await uploadController.DownloadAsync(url, Request.Headers.Range);
        }

        protected override Task<IQueryable<Tutorial>> ApplyQueryAsync(IQueryable<Tutorial> query)
        {
            query = query
                .Include(e => e.Thumbnail)
                .Include(e => e.Video);
            
            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.Name, "%" + keywords + "%"));

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
