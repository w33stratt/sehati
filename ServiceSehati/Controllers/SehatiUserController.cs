using FluentValidation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using MicrovacWebCore.Exceptions;
using MicrovacWebCore.Helpers;
using Model;
using Model.Common;
using Model.Common.Dto;
using ServiceSehati.Data;
using ServiceSehati.Helpers;
using ServiceSehati.Security;
using ServiceSehati.Services;
using ServiceSehati.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Dynamic.Core;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/user")]
    [Authorize(Policy = "Bearer")]
    public class SehatiUserController : ControllerBase
    {
        private readonly SehatiDbContext dbContext;
        private readonly ILogger<SehatiUserController> logger;

        private readonly UserManager<SehatiUser> userManager;
        private readonly IJobService jobService;
        private readonly DjplKeycloakService djplKeycloakService;
        private readonly IOssService externalOssService;

        public SehatiUserController(
            SehatiDbContext dbContext,
            ILogger<SehatiUserController> logger,
            UserManager<SehatiUser> userManager,
            RoleManager<IdentityRole> roleManager,
            IOptions<TokenAuthOption> tokenOptions,
            IJobService jobService,
            DjplKeycloakService djplKeycloakService,
            IOssService externalOssService
            )
        {
            this.dbContext = dbContext;
            this.userManager = userManager;
            this.jobService = jobService;
            this.logger = logger;
            this.djplKeycloakService = djplKeycloakService;
            this.externalOssService = externalOssService;
        }

        [HttpGet("")]
        [Authorize(Policy = SehatiRole.Administrator)]
        public async Task<List<UserDto>> GetAllAsync()
        {
            IQueryable<SehatiUser> exp = dbContext.Users;
            exp = await ApplyQueryAsync(exp);
            exp = ApplyPageAndSort(exp);

            var users = await exp.ToListAsync();
            var result = new List<UserDto>();

            foreach (var user in users)
            {
                var claimViewModels = (await userManager.GetClaimsAsync(user))
                    .Select(c => new ClaimDto { Type = c.Type, Value = c.Value })
                    .ToList();

                var item = new UserDto
                {
                    Id = user.Id,
                    UserName = user.UserName,
                    Email = user.Email,
                    FullName = user.FullName,
                    PhoneNumber = user.PhoneNumber,
                    IsActive = user.IsActive,
                    DjplUserId = user.DjplUserId,
                    FkCompanyId = user.FkCompanyId,
                    FkEmployeeId = user.FkEmployeeId,
                    Claims = claimViewModels
                };

                result.Add(item);
            }

            return result;
        }       

        [HttpGet("{id}")]
        [Authorize(Policy = SehatiRole.Administrator)]
        public async Task<UserDto> GetAsync(string id)
        {
            IQueryable<SehatiUser> exp = dbContext.Users.Where(e => e.Id == id);
            exp = await ApplyQueryAsync(exp);

            var user = await exp.FirstAsync();
            var claims = await userManager.GetClaimsAsync(user);
            var claimViewModels = claims.Select(c => new ClaimDto { Type = c.Type, Value = c.Value }).ToList();

            return new UserDto
            {
                Id = user.Id,
                UserName = user.UserName,
                Email = user.Email,
                FullName = user.FullName,
                PhoneNumber = user.PhoneNumber,
                DjplUserId = user.DjplUserId,
                IsActive = user.IsActive,
                FkCompanyId = user.FkCompanyId,
                FkEmployeeId = user.FkEmployeeId,
                Claims = claimViewModels
            };
        }

        [HttpGet("count")]
        [Authorize(Policy = SehatiRole.Administrator)]
        public async Task<long> CountAsync()
        {
            IQueryable<SehatiUser> exp = dbContext.Users;
            exp = await ApplyQueryAsync(exp);
            return await exp.LongCountAsync();
        }

        [HttpPost("save")]
        [HttpPut("save")]
        [Authorize(Policy = SehatiRole.Administrator)]
        public async Task<string> CreateOrUpdateAsync([FromBody] UserDto model)
        {
            return string.IsNullOrWhiteSpace(model.Id)
                ? await CreateAsync(model)
                : await UpdateAsync(model);
        }

        [HttpPost("")]
        [Authorize(Policy = SehatiRole.Administrator)]
        public async Task<string> CreateAsync([FromBody] UserDto model)
        {
            var isUsernameExists = dbContext.Set<SehatiUser>()
                .Where(x => x.UserName == model.UserName)
                .Any();

            if (isUsernameExists)
                throw new BadRequestException("User sudah terdaftar.");

            var djplUsers = await djplKeycloakService.GetUsersAsync(model.UserName);
            var djplUser = djplUsers.FirstOrDefault();
            if (djplUser == null)
                throw new BadRequestException("User tidak terdaftar di SSO DJPL.");

            var user = await CreateNonExistingUserAsync(new UserDto
            {
                UserName = model.UserName,
                Email = !string.IsNullOrWhiteSpace(model.Email) ? model.Email : djplUser.Email,
                FullName = djplUser.FirstName,
                PhoneNumber = model.PhoneNumber,
                DjplUserId = djplUser.Id,
            }, false);

            var roles = model.Claims != null
                ? model.Claims.Where(c => c.Type == ClaimTypes.Role).Select(c => c.Value).ToList()
                : [];

            var claims = new List<Claim>();
            foreach (var role in roles)
                claims.Add(new Claim(ClaimTypes.Role, role));

            var result = await userManager.AddClaimsAsync(user, claims);
            if (!result.Succeeded)
                throw new BadRequestException() { Errors = result.Errors };

            return user.Id;
        }

        [HttpPut("")]
        [Authorize(Policy = SehatiRole.Administrator)]
        public async Task<string> UpdateAsync([FromBody] UserDto model)
        {
            using var transaction = await dbContext.Database.BeginTransactionAsync();
            try
            {
                var user = await userManager.FindByIdAsync(model.Id);

                user.Email = model.Email;
                user.PhoneNumber = model.PhoneNumber;
                user.EmailConfirmed = true;

                var result = await userManager.UpdateAsync(user);

                if (result.Succeeded)
                {
                    var roles = model.Claims != null
                        ? model.Claims.Where(c => c.Type == ClaimTypes.Role).Select(c => c.Value).ToList()
                        : [];

                    var existingClaims = await userManager.GetClaimsAsync(user);
                    result = await userManager.RemoveClaimsAsync(user, existingClaims);

                    var claims = new List<Claim>();
                    foreach (var role in roles)
                        claims.Add(new Claim(ClaimTypes.Role, role));

                    if (result.Succeeded)
                        result = await userManager.AddClaimsAsync(user, claims);

                    if (result.Succeeded)
                    {
                        transaction.Commit();
                        return user.Id;
                    }
                }

                throw new BadRequestException() { Errors = result.Errors };
            }
            catch (Exception)
            {
                transaction.Rollback();
                throw;
            }
        }

        [HttpGet("{id}/enable")]
        [Authorize(Policy = SehatiRole.Administrator)]
        public async Task<string> EnableUserAsync(string id)
        {
            using var transaction = await dbContext.Database.BeginTransactionAsync();
            try
            {
                var user = await dbContext.Set<SehatiUser>()
                    .SingleAsync(e => e.Id == id);

                await userManager.SetLockoutEnabledAsync(user, false);
                await userManager.SetLockoutEndDateAsync(user, null);

                user.IsActive = true;
                dbContext.Update(user);
                await dbContext.SaveChangesAsync();

                await transaction.CommitAsync();
                return user.Id;
            }
            catch (Exception)
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        [HttpGet("{id}/disable")]
        [Authorize(Policy = SehatiRole.Administrator)]
        public async Task<string> DisableUserAsync(string id)
        {
            using var transaction = await dbContext.Database.BeginTransactionAsync();
            try
            {
                var user = await dbContext.Set<SehatiUser>()
                    .SingleAsync(e => e.Id == id);

                await userManager.SetLockoutEnabledAsync(user, true);
                await userManager.SetLockoutEndDateAsync(user, DateTime.UtcNow.AddYears(100));

                user.IsActive = false;
                dbContext.Update(user);
                await dbContext.SaveChangesAsync();

                await transaction.CommitAsync();
                return user.Id;
            }
            catch (Exception)
            {
                await transaction.RollbackAsync();
                throw;
            }
        }    

        [NonAction]
        [NotGenerated]
        public async Task<SehatiUser> CreateNonExistingUserAsync(UserDto model, bool createClaims = true)
        {
            using var transaction = await dbContext.Database.BeginTransactionAsync();
            try
            {
                var user = new SehatiUser
                {
                    UserName = model.UserName,
                    Email = model.Email,
                    FullName = model.FullName,
                    PhoneNumber = model.PhoneNumber,
                    EmailConfirmed = true,
                    DjplUserId = model.DjplUserId,
                    IsActive = true
                };

                var userNameType = UserHelper.GetUserNameType(model.UserName);

                Employee employee = null;
                if (userNameType == UserNameType.NIP || userNameType == UserNameType.NIK)
                {
                    employee = await dbContext.Set<Employee>().FirstAsync(e => e.Id == model.UserName);
                    user.PhoneNumber = employee.PhoneNumber;
                    user.FkEmployeeId = employee.Id;
                }

                if (userNameType == UserNameType.NIB)
                {
                    var company = await dbContext.Set<Company>()
                        .Where(e => e.Nib == model.UserName)
                        .FirstOrDefaultAsync();

                    if (company == null)
                    {
                        var inquiryNibResponse = await externalOssService.InquiryNibAsync(model.UserName);
                        if (inquiryNibResponse.Code != 200)
                            throw new BadRequestException(inquiryNibResponse.Message);

                        var nibData = inquiryNibResponse.Data;

                        var regionId = LayananHelper.DeserializeOssRegionId(nibData.RegionId);
                        var isRegionExist = await dbContext.Set<Region>().AnyAsync(e => e.Id == regionId);
                        if (!isRegionExist)
                            throw new BadRequestException("Daerah perusahaan ini tidak ditemukan.");

						company = new Company
                        {
                            Id = nibData.Nib,
                            Nib = nibData.Nib,
                            Name = nibData.Name,
                            Npwp = nibData.Npwp,
                            NibStatus = nibData.NibStatus,
                            NibDate = DateTime.SpecifyKind(nibData.NibDate, DateTimeKind.Utc),
                            PhoneNumber = nibData.PhoneNumber,
                            Email = nibData.Email,
                            Address = nibData.Address,
                            BusinessType = nibData.BusinessType,
                            FkRegionId = regionId
                        };

                        dbContext.Add(company);
                        await dbContext.SaveChangesAsync();
                    }

                    user.PhoneNumber = company.PhoneNumber;
                    user.FkCompanyId = company.Id;
                }

                var password = Guid.NewGuid().ToString("N").Substring(0, 12);
                var result = await userManager.CreateAsync(user, password);

                if (result.Succeeded)
                {
                    if (createClaims)
                        result = await CreateUserClaimsAsync(user, employee);

                    if (result.Succeeded)
                    {
                        await transaction.CommitAsync();
                        return await dbContext.Set<SehatiUser>()
                            .Include(e => e.Claims)
                            .Where(e => e.Id == user.Id)
                            .FirstAsync();
                    }
                }

                throw new BadRequestException() { Errors = result.Errors };
            }
            catch (Exception)
            {
                await transaction.RollbackAsync();
                throw;
            }
        }

        private async Task<IdentityResult> CreateUserClaimsAsync(SehatiUser user, Employee employee)
        {
            var claims = new List<Claim>();

            if (!string.IsNullOrWhiteSpace(user.FkCompanyId))
            {
                claims.Add(new Claim(ClaimTypes.Role, SehatiRole.Company));
            }
            else if (employee != null)
            {
                //var roleMappings = await dbContext.Set<EmployeeRoleMapping>()
                //    .Where(e => e.Position == employee.StructuralPosition || e.Position == employee.FunctionalPosition)
                //    .ToListAsync();

                //foreach (var mapping in mappings)
                //{
                //    claims.Add(new Claim(ClaimTypes.Role, mapping.Role));
                //}
            }

            var result = await userManager.AddClaimsAsync(user, claims);
            return result;
        }

        private async Task<IQueryable<SehatiUser>> ApplyQueryAsync(IQueryable<SehatiUser> query)
        {
			var keywords = GetQueryString<string>("keywords");
			if (!string.IsNullOrWhiteSpace(keywords))
				query = query.Where(e =>
					EF.Functions.ILike(e.FullName, "%" + keywords + "%") ||
					EF.Functions.ILike(e.UserName, "%" + keywords + "%") ||
					EF.Functions.ILike(e.Employee.Name, "%" + keywords + "%") ||
					EF.Functions.ILike(e.Employee.Nip, "%" + keywords + "%")
				);

			return await Task.FromResult(query);
        }

        private IQueryable<SehatiUser> Sort(IQueryable<SehatiUser> query, string sortFields)
        {
            var sortFieldsArray = sortFields.Split(',');
            foreach (var sortField in sortFieldsArray)
            {
                var sortOrder = "asc";
                var newSortField = sortField;
                if (sortField.StartsWith('-'))
                {
                    newSortField = sortField.Remove(0, 1);
                    sortOrder = "desc";
                }

                query = query.OrderBy(newSortField.Trim() + " " + sortOrder.Trim());
            }
            return query;
        }

        private IQueryable<SehatiUser> Page(IQueryable<SehatiUser> query, int pageBegin, int pageLength)
        {
            if (pageBegin > 0)
                query = query.Skip((pageBegin - 1) * pageLength);
            if (pageLength > 0)
                query = query.Take(pageLength);
            return query;
        }

        private IQueryable<SehatiUser> ApplyPageAndSort(IQueryable<SehatiUser> query)
        {
            var pageBegin = GetQueryString<int>("page", 1);
            var pageLength = GetQueryString<int>("perPage", 0);
            var sortFields = GetQueryString<string>("sort", "Id");

            query = Sort(query, sortFields);
            query = Page(query, pageBegin, pageLength);
            return query;
        }

        private TResult GetQueryString<TResult>(string key, TResult defaultValue = default(TResult))
        {
            var results = GetQueryStrings<TResult>(key).ToList();
            if (results.Count == 0)
                return defaultValue;
            return results[0];
        }

        private IEnumerable<TResult> GetQueryStrings<TResult>(string key)
        {
            if (HttpContext.Request.Query.ContainsKey(key))
            {
                foreach (var match in HttpContext.Request.Query[key])
                {
                    var type = typeof(TResult);
                    if (type.IsGenericType && type.GetGenericTypeDefinition() == typeof(Nullable<>))
                        type = type.GenericTypeArguments[0];

                    if (type.IsEnum)
                    {
                        yield return (TResult)Enum.ToObject(type, Convert.ToUInt64(match));
                    }

                    yield return (TResult)Convert.ChangeType(match, type);
                }
            }
        }
    }
}
