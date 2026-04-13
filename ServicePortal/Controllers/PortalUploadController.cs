using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.StaticFiles;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Primitives;
using Microsoft.IdentityModel.Tokens;
using Microsoft.Net.Http.Headers;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using MicrovacWebCore.Helpers;
using Model;
using Model.Dto;
using ServicePortal.Data;
using ServicePortal.Helpers;
using ServicePortal.Storage;
using System;
using System.Collections.Generic;
using System.IO;
using System.Threading.Tasks;

namespace ServicePortal.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/[controller]")]
    [Authorize(Policy = "Bearer")]
    public class PortalUploadController : CrudControllerAsync<Upload, long>
    {
        private readonly ILogger<PortalUploadController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly IStorageService storageService;
        public string uploadPath = "Assets/Portal";

        public PortalUploadController(
            PortalDbContext dbContext,
            ILogger<PortalUploadController> logger,
            IAuthorizationService authorizationService,
            IStorageService storageService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.storageService = storageService;
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override async Task<IList<Upload>> GetAllAsync()
        {
            return await base.GetAllAsync();
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override async Task<Upload> GetAsync(long id)
        {
            return await base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override async Task<long> CountAsync()
        {
            return await base.CountAsync();
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override async Task<long> PostAsync([FromBody] Upload model)
        {
            return await base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override Task<long> PutAsync([FromBody] Upload model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.AdministratorPortal)]
        public override async Task<long> DeleteAsync(long id)
        {
            return await base.DeleteAsync(id);
        }

        [NonAction]
        [NotGenerated]
        public async Task<FileStreamResult> DownloadAsync(string url, StringValues range)
        {
            try
            {
                var filePath = Path.Combine(uploadPath, url);
                var lastModifiedDate = await storageService.GetLastModified(filePath);

                var fileStream = StringValues.IsNullOrEmpty(range)
                    ? await storageService.ReadAsync(filePath)
                    : await storageService.ReadAsync(filePath, range);

                new FileExtensionContentTypeProvider().TryGetContentType(url, out var contentType);
                return File(
                    fileStream,
                    contentType ?? "application/octet-stream",
                    lastModifiedDate,
                    new EntityTagHeaderValue("\"" + lastModifiedDate.Ticks.ToString() + "\""),
                    true
                );
            }
            catch (Exception ex)
            {
                if (ex is DirectoryNotFoundException || ex is FileNotFoundException)
                    throw new NotFoundException();
                throw;
            }
        }

        [NonAction]
        [NotGenerated]
        public async Task<Upload> UploadImageAsync(UploadType type, IFormFile file, bool compress = false)
        {

            var directoryPath = Path.Combine(uploadPath, Guid.NewGuid().ToString());
            await storageService.CreateDirectoryAsync(directoryPath);

            var filePath = Path.Combine(directoryPath, file.FileName);

            if (compress)
            {
                filePath = Path.ChangeExtension(filePath, "webp");
                using (var imageStream = new MemoryStream())
                {
                    ImageHelper.Resize(file.OpenReadStream(), imageStream, 700);
                    imageStream.Seek(0, SeekOrigin.Begin);
                    using var image = await storageService.WriteAsync(filePath, imageStream);
                }
            }
            else
            {
                using var stream = await storageService.WriteAsync(filePath, file.OpenReadStream());
            }

            var thumbnailPath = ImageHelper.GetThumbnailPath(filePath);
            using (var thumbStream = new MemoryStream())
            {
                ImageHelper.CreateThumbnail(file.OpenReadStream(), thumbStream);
                thumbStream.Seek(0, SeekOrigin.Begin);
                using var thumb = await storageService.WriteAsync(thumbnailPath, thumbStream);
            }

            var upload = new Upload
            {
                Id = 0,
                Name = file.FileName,
                Size = file.Length,
                Type = type,
                Url = Path.GetRelativePath(uploadPath, filePath).Replace(Path.DirectorySeparatorChar, '/'),
                ThumbnailUrl = Path.GetRelativePath(uploadPath, thumbnailPath).Replace(Path.DirectorySeparatorChar, '/'),
            };

            dbContext.Add(upload);
            await dbContext.SaveChangesAsync();

            return upload;
        }

        [NonAction]
        [NotGenerated]
        public async Task<Upload> UploadFileAsync(UploadFileDto model)
        {
            var directoryPath = Path.Combine(uploadPath, Guid.NewGuid().ToString());
            await storageService.CreateDirectoryAsync(directoryPath);

            var filePath = Path.Combine(directoryPath, model.File.FileName);
            using var stream = await storageService.WriteAsync(filePath, model.File.OpenReadStream());

            var upload = new Upload
            {
                Id = 0,
                Name = model.File.FileName,
                Size = model.File.Length,
                Type = model.Type,
                Url = Path.GetRelativePath(uploadPath, filePath).Replace(Path.DirectorySeparatorChar, '/'),
            };

            dbContext.Add(upload);
            await dbContext.SaveChangesAsync();

            return upload;
        }

        [NonAction]
        [NotGenerated]
        public async Task<Upload> UploadFileAsync(Stream file, string fileName, long length, UploadType type)
        {
            var directoryPath = Path.Combine(uploadPath, Guid.NewGuid().ToString());
            await storageService.CreateDirectoryAsync(directoryPath);

            var filePath = Path.Combine(directoryPath, fileName);
            using var stream = await storageService.WriteAsync(filePath, file);

            var upload = new Upload
            {
                Id = 0,
                Name = fileName,
                Size = length,
                Type = type,
                Url = Path.GetRelativePath(uploadPath, filePath).Replace(Path.DirectorySeparatorChar, '/'),
            };

            dbContext.Add(upload);
            await dbContext.SaveChangesAsync();

            return upload;
        }
    }
}
