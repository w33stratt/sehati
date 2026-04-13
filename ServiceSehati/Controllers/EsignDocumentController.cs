using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Linq.Dynamic.Core;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.DynamicLinq;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using MicrovacWebCore.Helpers;
using Model;
using Model.Constant;
using Model.Dto;
using ServiceSehati.Data;
using ServiceSehati.Exceptions;
using ServiceSehati.Security;
using ServiceSehati.Services;
using ServiceSehati.Services.Interfaces;
using ServiceSehati.Storage;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/document/esign")]
    [Authorize(Policy = "Bearer")]
    public class EsignDocumentController : CrudControllerAsync<EsignDocument, long>
    {
        private readonly ILogger<SehatiUploadController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly IStorageService storageService;
        private readonly IDocumentService documentService;
        private readonly SehatiUploadController uploadController;
        private readonly UserResolverService userResolverService;        
        private readonly string uploadPath = "Assets/Document/Esign";

        public EsignDocumentController(
            SehatiDbContext dbContext,
            ILogger<SehatiUploadController> logger,
            IAuthorizationService authorizationService,
            IStorageService storageService,
            IDocumentService documentService,
            UserResolverService userResolverService,            
            SehatiUploadController uploadController
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.storageService = storageService;
            this.userResolverService = userResolverService;
            this.documentService = documentService;
            this.uploadController = uploadController;
            uploadController.uploadPath = uploadPath;
        }

        [Authorize(Policy = "ExceptCompany")]
        public override async Task<IList<EsignDocument>> GetAllAsync()
        {
            return await base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override async Task<EsignDocument> GetAsync(long id)
        {
            return await base.GetAsync(id);
        }

        [Authorize(Policy = "ExceptCompany")]
        public override async Task<long> CountAsync()
        {
            return await base.CountAsync();
        }
        
        public override async Task<long> PostAsync([FromBody] EsignDocument model)
        {
            // MAKE SURE SENDER IS THE SAME USER 
            var employee = await GetEmployeeForValidationById(model.FkSenderId);
            var authorizationResult = await authorizationService.AuthorizeAsync(User, new EsignDocument { Sender = employee }, new ManageEsignDocumentRequirement());
            if (!authorizationResult.Succeeded)
                throw new ForbiddenException();

            model.Sender = null;
            model.Receiver = null;
            model.Document = null;
            model.Signed = null;

            return await base.PostAsync(model);
        }
        
        public override async Task<long> PutAsync([FromBody] EsignDocument model)
        {
            // MAKE SURE SENDER IS THE SAME USER 
            var employee = await GetEmployeeForValidationById(model.FkSenderId);
            var authorizationResult = await authorizationService.AuthorizeAsync(User, new EsignDocument { Sender = employee }, new ManageEsignDocumentRequirement());
            if (!authorizationResult.Succeeded)
                throw new ForbiddenException();

            model.Sender = null;
            model.Receiver = null;
            model.Document = null;
            model.Signed = null;

            return await base.PutAsync(model);
        }

        public override async Task<long> DeleteAsync(long id)
        {
            // MAKE SURE SENDER IS THE SAME USER 
            var signedDocument = await dbContext.Set<EsignDocument>()
                .AsNoTracking()
                .Include(e => e.Sender)
                .Where(e => e.Id == id)
                .FirstAsync();

            var authorizationResult = await authorizationService.AuthorizeAsync(User, signedDocument, new ManageEsignDocumentRequirement());
            if (!authorizationResult.Succeeded)
                throw new ForbiddenException();

            return await base.DeleteAsync(id);
        }


        [HttpPost("upload/file")]
        [HttpPut("upload/file")]
        [Authorize(Policy = "ExceptCompany")]
        public async Task<Upload> UploadFileAsync([FromForm] UploadFileDto model)
        {
            var upload = await uploadController.UploadFileAsync(model, "application/pdf");
            return upload;
        }

        [HttpGet("download/{folder}/{file}")]
        [ResponseCache(Duration = 3600)]
        [Authorize(Policy = "ExceptCompany")]
        public async Task<FileStreamResult> DownloadAsync(string folder, string file)
        {
            var url = $"{folder}/{file}";
            return await uploadController.DownloadAsync(url, Request.Headers.Range);
        }

        [HttpPost("sign")]
        public async Task<IActionResult> SignAsync([FromBody] SignDocumentDto model)
        {
            // MAKE SURE THE RECEIVER IS THE SAME USER
            var signedDocument = await dbContext.Set<EsignDocument>()
                .Include(e => e.Document)
                .Include(e => e.Receiver)
                .Where(e => e.Id == model.Id)
                .FirstAsync();

            var authorizationResult = await authorizationService.AuthorizeAsync(User, signedDocument, new SignEsignDocumentRequirement());
            if (!authorizationResult.Succeeded)
                throw new ForbiddenException();

            var documentPath = Path.Combine(uploadPath, signedDocument.Document.Url);

            using var documentStream = await storageService.ReadAsync(documentPath);
            var fileName = Path.GetFileNameWithoutExtension(signedDocument.Document.Url) + "-" + Guid.NewGuid().ToString("N") + ".pdf";
            var signResponse = await documentService.SignAsync(documentStream, new SignDocumentRequestDto
            {
                Path = fileName,
                Nik = signedDocument.Receiver.Nik,
                Passphrase = model.Passphrase
            });

            var esignLog = new EsignDocumentLog
            {
                LogDate = DateTime.UtcNow,
                Signer = signedDocument.Receiver.Nik,
                Succeed = string.IsNullOrEmpty(signResponse.Error),
                Message = string.IsNullOrEmpty(signResponse.Error) ? signResponse.Message : signResponse.Error,
                FkEntityId = signedDocument.Id
            };

            dbContext.Add(esignLog);
            await dbContext.SaveChangesAsync();

            if (!string.IsNullOrWhiteSpace(signResponse.Error))
                throw new EsignException<EsignDocumentLog>(esignLog);

            var content = Convert.FromBase64String(signResponse.Base64File);
            using (var ms = new MemoryStream(content))
            {
                var upload = await uploadController.UploadFileAsync(ms, fileName, ms.Length, UploadType.Document);
                signedDocument.FkSignedId = upload.Id;
                signedDocument.SignedAt = DateTime.UtcNow;
            }

            await dbContext.SaveChangesAsync();
            return Ok(new RequestResult() { Message = "Success" });
        }

        private async Task<Employee> GetEmployeeForValidationById(string id)
        {
            return await dbContext.Set<Employee>()
                .AsNoTracking()
                .FirstAsync(e => e.Id == id);
        }

        protected override Task<IQueryable<EsignDocument>> ApplyQueryAsync(IQueryable<EsignDocument> query)
        {
            query = query
                .Include(e => e.Sender)
                .Include(e => e.Receiver)
                .Include(e => e.Document)
                .Include(e => e.Signed);

            query = ApplyRoleFilter(query);
            query = query.AsNoTracking();            

            return base.ApplyQueryAsync(query);
        }

        protected IQueryable<EsignDocument> ApplyRoleFilter(IQueryable<EsignDocument> query)
        {
            var isAdmin = userResolverService.IsAdministrator();
            var nik = userResolverService.GetNik();
            if (!isAdmin && !string.IsNullOrWhiteSpace(nik))
                query = query.Where(e => e.Sender.Nik == nik || e.Receiver.Nik == nik);

            return query;
        }
    }
}
