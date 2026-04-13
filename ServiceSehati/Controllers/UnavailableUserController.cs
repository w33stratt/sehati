using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using Model;
using Model.Constant;
using ServiceSehati.Data;
using ServiceSehati.Security;
using ServiceSehati.Services;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/unavailable-user")]
    [Authorize(Policy = "Bearer")]
    public class UnavailableUserController : CrudControllerAsync<UnavailableUser, long>
    {
        private readonly ILogger<UnavailableUserController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly UserResolverService userResolverService;

        public UnavailableUserController(
            SehatiDbContext dbContext,
            ILogger<UnavailableUserController> logger,
            IAuthorizationService authorizationService,
            UserResolverService userResolverService
            ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.userResolverService = userResolverService;
        }

        [Authorize(Policy = SehatiPrivilege.ReadUnavailableUser)]
        public override Task<IList<UnavailableUser>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = SehatiPrivilege.ReadUnavailableUser)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [Authorize(Policy = SehatiPrivilege.ReadUnavailableUser)]
        public override Task<UnavailableUser> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        public override async Task<long> PostAsync([FromBody] UnavailableUser model)
        {
            var unavailableSehatiUser = await dbContext.Set<SehatiUser>()
                .Include(e => e.Employee).ThenInclude(e => e.SatuanKerja)
                .Where(e => e.Id == model.FkUserId)
                .AsNoTracking()
                .FirstAsync();

            var authorizationResult = await authorizationService.AuthorizeAsync(User, unavailableSehatiUser, new ManageUnavailableUserRequirement());
            if (!authorizationResult.Succeeded)
                throw new ForbiddenException();

            model.SehatiUser = null;
            return await base.PostAsync(model);
        }

        public override async Task<long> PutAsync([FromBody] UnavailableUser model)
        {
            var unavailableSehatiUser = await dbContext.Set<SehatiUser>()
               .Include(e => e.Employee).ThenInclude(e => e.SatuanKerja)
               .Where(e => e.Id == model.FkUserId)
               .AsNoTracking()
               .FirstAsync();

            var authorizationResult = await authorizationService.AuthorizeAsync(User, unavailableSehatiUser, new ManageUnavailableUserRequirement());
            if (!authorizationResult.Succeeded)
                throw new ForbiddenException();

            model.SehatiUser = null;
            return await base.PutAsync(model);
        }

        public override async Task<long> DeleteAsync(long id)
        {
            var unavailableSehatiUser = await dbContext.Set<UnavailableUser>()
               .Include(e => e.SehatiUser).ThenInclude(e => e.Employee).ThenInclude(e => e.SatuanKerja)
               .Where(e => e.Id == id)               
               .Select(e => e.SehatiUser)
               .AsNoTracking()
               .FirstAsync();

            var authorizationResult = await authorizationService.AuthorizeAsync(User, unavailableSehatiUser, new ManageUnavailableUserRequirement());
            if (!authorizationResult.Succeeded)
                throw new ForbiddenException();

            return await base.DeleteAsync(id);
        }

        protected override Task<IQueryable<UnavailableUser>> ApplyQueryAsync(IQueryable<UnavailableUser> query)
        { 
            var queryType = GetQueryString<string>("queryType");
            if (queryType == "list")
                query = ApplyListQuery(query);

            var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
            var isAdministrator = userResolverService.IsAdministrator();
            if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
                query = query.Where(e => e.SehatiUser.Employee.SatuanKerja.Code == satuanKerjaCode);

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }

        protected IQueryable<UnavailableUser> ApplyListQuery(IQueryable<UnavailableUser> query)
        {
            query = query.Include(e => e.SehatiUser);
            return query;
        }
    }
}
