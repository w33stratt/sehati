using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using MicrovacWebCore.Helpers;
using Model;
using Model.Constant;
using Model.Dto;
using Model.Layanan;
using Model.Layanan.Dto;
using Model.Layanan.TUKS.Base;
using Newtonsoft.Json;
using ServiceSehati.Data;
using ServiceSehati.Helpers;
using ServiceSehati.Security;
using ServiceSehati.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/tuks-temporary")]
    [Authorize(Policy = "Bearer")]
    public class TuksTemporaryController : CrudControllerAsync<TuksTemporary, long>
    {
        private const string publicUploadPath = "Assets/Tuks/Public";

        private readonly ILogger<TuksTemporaryController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly TuksController tuksController;
        private readonly SehatiUploadController uploadController;
        private readonly UserResolverService userResolverService;

        public TuksTemporaryController(
            SehatiDbContext dbContext,
            ILogger<TuksTemporaryController> logger,
            IAuthorizationService authorizationService,
            TuksController tuksController,
            SehatiUploadController uploadController,
            UserResolverService userResolverService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.tuksController = tuksController;
            this.userResolverService = userResolverService;

            this.uploadController = uploadController;
            this.uploadController.uploadPath = publicUploadPath;
        }

        [Authorize(Policy = SehatiPrivilege.ReadTuksTemporary)]
        public override Task<IList<TuksTemporary>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiPrivilege.ReadTuksTemporary)]
        public override Task<TuksTemporary> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiPrivilege.ReadTuksTemporary)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [Authorize(Policy = SehatiRole.Company)]
        public override async Task<long> PostAsync([FromBody] TuksTemporary model)
        {
            var isAdmin = User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var nib = User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = model.FkCompanyId == nib;
            if (!(isAdmin || isSameCompany))
                throw new ForbiddenException();

            model.Note = null;
            model.SubmissionDate = null;
            model.ApprovedDate = null;
            model.ApprovedBy = null;
            model.Tuks = null;
            model.FkTuksId = null;

            return await base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Company)]
        public override async Task<long> PutAsync([FromBody] TuksTemporary model)
        {
            var isAdmin = User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var nib = User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = model.FkCompanyId == nib;
            if (!(isAdmin || isSameCompany))
                throw new ForbiddenException();

            var tuksTemporary = await dbContext.Set<TuksTemporary>()
                .Where(e => e.Id == model.Id)
                .FirstAsync();

            if (tuksTemporary.ApprovedDate != null)
                throw new BadRequestException("Tuks sementara telah disetujui.");
            if (tuksTemporary.SubmissionDate != null && !string.IsNullOrWhiteSpace(nib))
                throw new BadRequestException("Tuks sementara telah dikirim.");

            tuksTemporary.LayananType = model.LayananType;
            tuksTemporary.Data = model.Data;
            dbContext.Update(tuksTemporary);
            await dbContext.SaveChangesAsync();
            return tuksTemporary.Id;
        }

        [Authorize(Policy = SehatiRole.Company)]
        public override async Task<long> DeleteAsync(long id)
        {
            var tuksTemporary = await dbContext.Set<TuksTemporary>()
                .Where(e => e.Id == id)
                .FirstAsync();

            var isAdmin = User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var nib = User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = tuksTemporary.FkCompanyId == nib;
            if (!(isAdmin || isSameCompany))
                throw new ForbiddenException();

            if (tuksTemporary.ApprovedDate != null)
                throw new BadRequestException("Tuks sementara telah disetujui.");
            if (tuksTemporary.SubmissionDate != null && !string.IsNullOrWhiteSpace(nib))
                throw new BadRequestException("Tuks sementara telah dikirim.");

            dbContext.Remove(tuksTemporary);
            await dbContext.SaveChangesAsync();
            return id;
        }

        [HttpPost("upload/file")]
        [HttpPut("upload/file")]
        [Authorize(Policy = SehatiRole.Company)]
        public async Task<Upload> UploadFileAsync([FromForm] UploadFileDto model)
        {
            var upload = await uploadController.UploadFileAsync(model, "application/pdf");
            return upload;
        }

        [HttpGet("download/{folder}/{file}")]
        [ResponseCache(Duration = 3600)]
        [Authorize(Policy = SehatiPrivilege.ReadTuksTemporary)]
        public async Task<FileStreamResult> DownloadAsync(string folder, string file)
        {
            var url = $"{folder}/{file}";
            return await uploadController.DownloadAsync(url, Request.Headers.Range);
        }

        [HttpGet("{id}/submit")]
        [Authorize(Policy = SehatiRole.Company)]
        public async Task<IActionResult> SubmitAsync(long id)
        {
            var tuksTemporary = await dbContext.Set<TuksTemporary>()
                .Where(e => e.Id == id)
                .FirstAsync();

            var tuks = JsonConvert.DeserializeObject<Tuks>(tuksTemporary.Data);
            var isAdmin = User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var nib = User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = tuks.FkOwnerId == nib;

            if (!(isAdmin || isSameCompany))
                throw new ForbiddenException();
            if (tuksTemporary.SubmissionDate != null)
                throw new BadRequestException("Tuks sementara telah dikirim.");

            tuksTemporary.SubmissionDate = DateTime.UtcNow;
            dbContext.Update(tuksTemporary);
            await dbContext.SaveChangesAsync();
            return Ok(new RequestResult() { Message = "Success" });
        }

        [HttpPost("{id}/approve")]
        [Authorize(Policy = SehatiPrivilege.ReadTuksTemporary)]
        public async Task<IActionResult> ApproveAsync(long id, [FromBody] ApproveTaskDto model)
        {
            var tuksTemporary = await dbContext.Set<TuksTemporary>()
                .Where(e => e.Id == id)
                .FirstAsync();

            var authorizationResult = await authorizationService.AuthorizeAsync(User, tuksTemporary, new ManageTuksTemporaryInternalRequirement());
            if (!authorizationResult.Succeeded)
                throw new ForbiddenException();

            if (tuksTemporary.SubmissionDate == null)
                throw new BadRequestException("Harap kirim tuks sementara terlebih dahulu.");
            if (tuksTemporary.ApprovedDate != null)
                throw new BadRequestException("Tuks sementara telah disetujui.");

            if (model.Status == ApprovalStatus.Revise)
            {
                tuksTemporary.Note = model.Note;
                tuksTemporary.SubmissionDate = null;
                dbContext.Update(tuksTemporary);
                await dbContext.SaveChangesAsync();
                return Ok(new RequestResult() { Message = "Success" });
            }

            using var transaction = await dbContext.Database.BeginTransactionAsync();
            try
            {
                tuksTemporary.ApprovedBy = userResolverService.GetNameIdentifier();
                tuksTemporary.ApprovedDate = DateTime.UtcNow;

                var tuksId = await CreateTuksFromTemporaryAsync(tuksTemporary);
                tuksTemporary.FkTuksId = tuksId;

                dbContext.Update(tuksTemporary);
                await dbContext.SaveChangesAsync();
                await transaction.CommitAsync();

                return Ok(new RequestResult() { Message = "Success" });
            }
            catch (Exception)
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        private async Task<long> CreateTuksFromTemporaryAsync(TuksTemporary tuksTemporary)
        {
            var tuks = JsonConvert.DeserializeObject<Tuks>(tuksTemporary.Data);
            tuks.LayananType = tuksTemporary.LayananType;
            tuks.Status = TuksStatus.Final;
            tuks.Documents = tuks.Documents.Where(e => e.Type == TuksDocumentType.Izin).ToList();
            tuks.Number = tuks.Number.Trim();
            tuks.PermitNumber = tuks.PermitNumber.Trim();
            tuks.PermitDate = DateHelper.GetUtcToday(tuks.PermitDate);
            tuks.PermitExpiredDate = DateHelper.GetUtcToday(tuks.PermitExpiredDate);

            var tuksId = await tuksController.CreateAsync(tuks, true, false, true);
            return tuksId;
        }

        protected override Task<IQueryable<TuksTemporary>> ApplyQueryAsync(IQueryable<TuksTemporary> query)
        {
            query = query.Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

            var nib = userResolverService.GetNib();
            if (!string.IsNullOrWhiteSpace(nib))
                query = query.Where(e => e.FkCompanyId == nib);

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.Company.Name, "%" + keywords + "%"));

            var isSubmitted = GetQueryString<bool?>("isSubmitted");
            if (isSubmitted.HasValue && isSubmitted.Value)
                query = query.Where(e => e.SubmissionDate != null);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
