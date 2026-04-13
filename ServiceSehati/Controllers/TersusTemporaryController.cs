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
using Model.Layanan.TERSUS.Base;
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
    [Route("api/v1/tersus-temporary")]
    [Authorize(Policy = "Bearer")]
    public class TersusTemporaryController : CrudControllerAsync<TersusTemporary, long>
    {
        private const string publicUploadPath = "Assets/Tersus/Public";

        private readonly ILogger<TersusTemporaryController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly TersusController tersusController;
        private readonly SehatiUploadController uploadController;
        private readonly UserResolverService userResolverService;

        public TersusTemporaryController(
            SehatiDbContext dbContext,
            ILogger<TersusTemporaryController> logger,
            IAuthorizationService authorizationService,
            TersusController tersusController,
            SehatiUploadController uploadController,
            UserResolverService userResolverService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.tersusController = tersusController;
            this.userResolverService = userResolverService;

            this.uploadController = uploadController;
            this.uploadController.uploadPath = publicUploadPath;
        }

        [Authorize(Policy = SehatiPrivilege.ReadTersusTemporary)]
        public override Task<IList<TersusTemporary>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiPrivilege.ReadTersusTemporary)]
        public override Task<TersusTemporary> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiPrivilege.ReadTersusTemporary)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [Authorize(Policy = SehatiRole.Company)]
        public override async Task<long> PostAsync([FromBody] TersusTemporary model)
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
            model.Tersus = null;
            model.FkTersusId = null;

            return await base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Company)]
        public override async Task<long> PutAsync([FromBody] TersusTemporary model)
        {
            var isAdmin = User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var nib = User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = model.FkCompanyId == nib;
            if (!(isAdmin || isSameCompany))
                throw new ForbiddenException();

            var tersusTemporary = await dbContext.Set<TersusTemporary>()
                .Where(e => e.Id == model.Id)
                .FirstAsync();

            if (tersusTemporary.ApprovedDate != null)
                throw new BadRequestException("Tersus sementara telah disetujui.");
            if (tersusTemporary.SubmissionDate != null && !string.IsNullOrWhiteSpace(nib))
                throw new BadRequestException("Tersus sementara telah dikirim.");

            tersusTemporary.LayananType = model.LayananType;
            tersusTemporary.Data = model.Data;
            dbContext.Update(tersusTemporary);
            await dbContext.SaveChangesAsync();
            return tersusTemporary.Id;
        }

        [Authorize(Policy = SehatiRole.Company)]
        public override async Task<long> DeleteAsync(long id)
        {
            var tersusTemporary = await dbContext.Set<TersusTemporary>()
                .Where(e => e.Id == id)
                .FirstAsync();

            var isAdmin = User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var nib = User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = tersusTemporary.FkCompanyId == nib;
            if (!(isAdmin || isSameCompany))
                throw new ForbiddenException();

            if (tersusTemporary.ApprovedDate != null)
                throw new BadRequestException("Tersus sementara telah disetujui.");
            if (tersusTemporary.SubmissionDate != null && !string.IsNullOrWhiteSpace(nib))
                throw new BadRequestException("Tersus sementara telah dikirim.");

            dbContext.Remove(tersusTemporary);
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
        [Authorize(Policy = SehatiPrivilege.ReadTersusTemporary)]
        public async Task<FileStreamResult> DownloadAsync(string folder, string file)
        {
            var url = $"{folder}/{file}";
            return await uploadController.DownloadAsync(url, Request.Headers.Range);
        }

        [HttpGet("{id}/submit")]
        [Authorize(Policy = SehatiRole.Company)]
        public async Task<IActionResult> SubmitAsync(long id)
        {
            var tersusTemporary = await dbContext.Set<TersusTemporary>()
                .Where(e => e.Id == id)
                .FirstAsync();

            var tersus = JsonConvert.DeserializeObject<Tersus>(tersusTemporary.Data);
            var isAdmin = User.HasClaim(e => e.Type == ClaimTypes.Role && e.Value == SehatiRole.Administrator);
            var nib = User.Claims.FirstOrDefault(e => e.Type == "nib")?.Value;
            var isSameCompany = tersus.FkOwnerId == nib;

            if (!(isAdmin || isSameCompany))
                throw new ForbiddenException();
            if (tersusTemporary.SubmissionDate != null)
                throw new BadRequestException("Tersus sementara telah dikirim.");

            tersusTemporary.SubmissionDate = DateTime.UtcNow;
            dbContext.Update(tersusTemporary);
            await dbContext.SaveChangesAsync();
            return Ok(new RequestResult() { Message = "Success" });
        }

        [HttpPost("{id}/approve")]
        [Authorize(Policy = SehatiPrivilege.ReadTersusTemporary)]
        public async Task<IActionResult> ApproveAsync(long id, [FromBody] ApproveTaskDto model)
        {
            var tersusTemporary = await dbContext.Set<TersusTemporary>()
                .Where(e => e.Id == id)
                .FirstAsync();

            var authorizationResult = await authorizationService.AuthorizeAsync(User, tersusTemporary, new ManageTersusTemporaryInternalRequirement());
            if (!authorizationResult.Succeeded)
                throw new ForbiddenException();

            if (tersusTemporary.SubmissionDate == null)
                throw new BadRequestException("Harap kirim tersus sementara terlebih dahulu.");
            if (tersusTemporary.ApprovedDate != null)
                throw new BadRequestException("Tersus sementara telah disetujui.");

            if (model.Status == ApprovalStatus.Revise)
            {
                tersusTemporary.Note = model.Note;
                tersusTemporary.SubmissionDate = null;
                dbContext.Update(tersusTemporary);
                await dbContext.SaveChangesAsync();
                return Ok(new RequestResult() { Message = "Success" });
            }

            using var transaction = await dbContext.Database.BeginTransactionAsync();
            try
            {
                tersusTemporary.ApprovedBy = userResolverService.GetNameIdentifier();
                tersusTemporary.ApprovedDate = DateTime.UtcNow;

                var tersusId = await CreateTersusFromTemporaryAsync(tersusTemporary);
                tersusTemporary.FkTersusId = tersusId;

                dbContext.Update(tersusTemporary);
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

        private async Task<long> CreateTersusFromTemporaryAsync(TersusTemporary tersusTemporary)
        {
            var tersus = JsonConvert.DeserializeObject<Tersus>(tersusTemporary.Data);
            tersus.LayananType = tersusTemporary.LayananType;
            tersus.Status = TersusStatus.Final;
            tersus.Documents = tersus.Documents.Where(e => e.Type == TersusDocumentType.Izin).ToList();
            tersus.Number = tersus.Number.Trim();
            tersus.PermitNumber = tersus.PermitNumber.Trim();
            tersus.PermitDate = DateHelper.GetUtcToday(tersus.PermitDate);
            tersus.PermitExpiredDate = DateHelper.GetUtcToday(tersus.PermitExpiredDate);

            var tersusId = await tersusController.CreateAsync(tersus, true, false, true);
            return tersusId;
        }

        protected override Task<IQueryable<TersusTemporary>> ApplyQueryAsync(IQueryable<TersusTemporary> query)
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
