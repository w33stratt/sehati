using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
using Model.Dto;
using Model.Portal;
using ServicePortal.Data;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServicePortal.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/[controller]")]
    [Authorize(Policy = "Bearer")]
    public class AnnouncementController : CrudControllerAsync<Announcement, long>
    {
        private readonly ILogger<AnnouncementController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly PortalUploadController uploadController;

        public AnnouncementController(
            PortalDbContext dbContext,
            ILogger<AnnouncementController> logger,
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
        public override Task<IList<Announcement>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<Announcement> GetAsync(long id)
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
        public async Task<IList<Announcement>> GetAllPublishedAsync()
        {
            var query = dbContext.Set<Announcement>()
                .Where(e => e.IsPublished == true);

            query = await ApplyQueryAsync(query);
            query = ApplyPageAndSort(query);
            var announcements = await query.ToListAsync();
            return announcements;
        }

        [HttpGet("{id}/published")]
        [AllowAnonymous]
        public async Task<Announcement> GetPublishedByIdAsync(long id)
        {
            var query = dbContext.Set<Announcement>().Where(e => e.Id == id && e.IsPublished == true);
            query = await ApplyQueryAsync(query);
            var announcement = await query.FirstAsync();
            return announcement;
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> PostAsync([FromBody] Announcement model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> PutAsync([FromBody] Announcement model)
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
            var upload = await uploadController.UploadImageAsync(UploadType.AnnouncementImage, model.File);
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

        protected override Task<IQueryable<Announcement>> ApplyQueryAsync(IQueryable<Announcement> query)
        {
            query = query
                .Include(e => e.Image);

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.Title, "%" + keywords + "%"));

            var isActive = GetQueryString<bool?>("isActive");
            if (isActive == true)
            {
                var currentDate = DateTime.UtcNow;
                query = query.Where(e => e.StartDate <= currentDate && e.EndDate >= currentDate);
            }

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
