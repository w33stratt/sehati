using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using Model;
using Model.Common;
using Model.Constant;
using ServiceSehati.Data;
using ServiceSehati.Helpers;
using ServiceSehati.Services;
using ServiceSehati.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/company")]
    [Authorize(Policy = "Bearer")]
    public class CompanyController : CrudControllerAsync<Company, string>
    {
        private readonly ILogger<CompanyController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly IOssService externalOssService;
        private readonly UserResolverService userResolverService;

        public CompanyController(
            SehatiDbContext dbContext,
            ILogger<CompanyController> logger,
            IAuthorizationService authorizationService,
            IOssService externalOssService,
            UserResolverService userResolverService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.externalOssService = externalOssService;
            this.userResolverService = userResolverService;
        }

        [Authorize(Policy = SehatiPrivilege.ReadCompany)]
        public override Task<IList<Company>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [Authorize(Policy = SehatiPrivilege.ReadCompany)]
        public override Task<Company> GetAsync(string id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<string> PostAsync([FromBody] Company model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<string> PutAsync([FromBody] Company model)
        {
            return base.PutAsync(model);
        }

        [HttpGet("compact")]
        [Authorize(Policy = SehatiRole.Company)]
        public async Task<IList<Company>> GetAllCompactAsync()
        {
            var query = (IQueryable<Company>)dbContext.Set<Company>();

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.Name, "%" + keywords + "%"));

            query = ApplyPageAndSort(query);

            var companies = await query.ToListAsync();

            return companies.Select(e => new Company
            {
                Id = e.Id,
                Nib = e.Nib,
                Name = e.Name
            }).ToList();
        }

        [HttpGet("{id}/sync")]
        [Authorize(Policy = SehatiRole.Administrator)]
        public async Task<string> SyncAsync(string id)
        {
            var inquiryNibResponse = await externalOssService.InquiryNibAsync(id);
            if (inquiryNibResponse.Code != 200)
                throw new BadRequestException(inquiryNibResponse.Message);

            var nibData = inquiryNibResponse.Data;

            var regionId = LayananHelper.DeserializeOssRegionId(nibData.RegionId);
            var isRegionExist = await dbContext.Set<Region>().AnyAsync(e => e.Id == regionId);
            if (!isRegionExist)
                throw new BadRequestException("Daerah perusahaan ini tidak ditemukan.");

            var company = await dbContext.Set<Company>()
                .FirstOrDefaultAsync(e => e.Id == nibData.Nib);

            var isCompanyExist = true;
            if (company == null)
            {
                company = new Company();
                isCompanyExist = false;
            }

            company.Id = nibData.Nib;
            company.Nib = nibData.Nib;
            company.Name = nibData.Name;
            company.Npwp = nibData.Npwp;
            company.NibStatus = nibData.NibStatus;
            company.NibDate = DateTime.SpecifyKind(nibData.NibDate, DateTimeKind.Utc);
            company.PhoneNumber = nibData.PhoneNumber;
            company.Email = nibData.Email;
            company.Address = nibData.Address;
            company.BusinessType = nibData.BusinessType;
            company.FkRegionId = regionId;

            if (isCompanyExist)
                dbContext.Update(company);
            else
                dbContext.Add(company);

            await dbContext.SaveChangesAsync();

            return company.Id;
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<string> DeleteAsync(string id)
        {
            return base.DeleteAsync(id);
        }

        protected override Task<IQueryable<Company>> ApplyQueryAsync(IQueryable<Company> query)
        {
            var queryType = GetQueryString<string>("queryType");
            if (queryType == "full")
                query = query
                    .Include(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent);

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e =>
                    EF.Functions.ILike(e.Name, "%" + keywords + "%") ||
                    EF.Functions.ILike(e.Nib, "%" + keywords + "%")
                );

            var nib = userResolverService.GetNib();
            if (!string.IsNullOrWhiteSpace(nib))
                query = query.Where(e => e.Id == nib);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }
    }
}
