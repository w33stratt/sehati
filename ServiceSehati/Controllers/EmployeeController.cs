using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Helpers;
using Model;
using Model.Constant;
using Model.Layanan;
using ServiceSehati.Data;
using ServiceSehati.Services;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/[controller]")]
    [Authorize(Policy = "Bearer")]
    public class EmployeeController : CrudControllerAsync<Employee, string>
    {
        private readonly ILogger<EmployeeController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly UserResolverService userResolverService;

        public EmployeeController(
            SehatiDbContext dbContext,
            ILogger<EmployeeController> logger,
            IAuthorizationService authorizationService,
            UserResolverService userResolverService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.userResolverService = userResolverService;
        }

        [Authorize(Policy = SehatiPrivilege.ReadEmployee)]
        public override Task<IList<Employee>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        [Authorize(Policy = "ExceptCompany")]
        public override async Task<Employee> GetAsync(string id)
        {
            var query = (IQueryable<Employee>)dbContext.Set<Employee>();
            query = await ApplyQueryAsync(query);

            var employeeId = userResolverService.GetNip() ?? userResolverService.GetNik();
            if (!string.IsNullOrWhiteSpace(employeeId))
                query = query.Where(e => e.Id == employeeId);

            var result = await query.SingleOrDefaultAsync();
            return result;
        }

        [Authorize(Policy = SehatiPrivilege.ReadEmployee)]
        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<string> PostAsync([FromBody] Employee model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<string> PutAsync([FromBody] Employee model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<string> DeleteAsync(string id)
        {
            return base.DeleteAsync(id);
        }

        [NonAction]
        [NotGenerated]
        public async Task<List<Employee>> GetByRoleAndSatuanKerjaAsync(string role, string satkerCode)
        {
            var employeesQuery = dbContext.Set<SehatiUser>()
                .Include(e => e.Employee)
                .Include(e => e.Claims)
                .Where(e => e.IsActive);

            if (!string.IsNullOrWhiteSpace(satkerCode))
                employeesQuery = employeesQuery.Where(e => e.Employee.SatuanKerja.Code == satkerCode);
            if (!string.IsNullOrWhiteSpace(role))
                employeesQuery = employeesQuery.Where(e => e.Claims.Any(c => c.ClaimType == ClaimTypes.Role && c.ClaimValue == role));

            var employees = await employeesQuery
                .AsNoTracking()
                .Select(e => new Employee
                {
                    Id = e.Employee.Id,
                    Email = e.Employee.Email,
                    PhoneNumber = e.Employee.PhoneNumber
                })
                .ToListAsync();

            return employees;
        }

        [NonAction]
        [NotGenerated]
        public async Task<List<Employee>> GetEvaluatorEmployeesByPermitAsync<TLayananEvaluator, TEntity, TEntityId>(TEntityId id)
            where TLayananEvaluator : class, ILayananEvaluator<TEntity, TEntityId>
            where TEntity : IModel<TEntityId>
        {
            var employees = await dbContext.Set<TLayananEvaluator>()
                .Include(e => e.Evaluator).ThenInclude(e => e.Employee)
                .Where(e => e.FkEntityId.Equals(id))
                .AsNoTracking()
                .Select(e => e.Evaluator.Employee)
                .ToListAsync();

            return employees;
        }

        protected override Task<IQueryable<Employee>> ApplyQueryAsync(IQueryable<Employee> query)
        {
            query = query.Include(e => e.SehatiUser);

            var includes = GetQueryStrings<string>("includes");
            if (includes.Contains("satuanKerja"))
                query = query.Include(e => e.SatuanKerja);

            var satuanKerjaCode = userResolverService.GetSatuanKerjaCode();
            var isAdministrator = userResolverService.IsAdministrator();
            if (!string.IsNullOrWhiteSpace(satuanKerjaCode) && !isAdministrator)
                query = query.Where(e => e.SatuanKerja.Code == satuanKerjaCode);

            var keywords = GetQueryString<string>("keywords");
			if (!string.IsNullOrWhiteSpace(keywords))
				query = query.Where(e =>
					EF.Functions.ILike(e.Name, "%" + keywords + "%") ||
					EF.Functions.ILike(e.Nip, "%" + keywords + "%")
				);

            var hasUser = GetQueryString<bool?>("hasUser");
            if (hasUser.HasValue)
            {
                if (hasUser.Value)
                    query = query.Where(e => e.SehatiUser != null);
                else
                    query = query.Where(e => e.SehatiUser == null);
            }

            query = query.AsNoTracking();

			return base.ApplyQueryAsync(query);
        }
    }
}
