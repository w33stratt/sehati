using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
using Model.Task;
using ServiceSehati.Data;
using ServiceSehati.Services;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/layanan-task")]
    [Authorize(Policy = "Bearer")]
    public class LayananTaskController : CrudControllerAsync<LayananTask, long>
    {
        private readonly ILogger<LayananTaskController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly UserResolverService userResolverService;

        public LayananTaskController(
            SehatiDbContext dbContext,
            ILogger<LayananTaskController> logger,
            IAuthorizationService authorizationService,
            UserResolverService userResolverService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.userResolverService = userResolverService;
        }

        public override Task<IList<LayananTask>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        public override Task<LayananTask> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PostAsync([FromBody] LayananTask model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PutAsync([FromBody] LayananTask model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }

        protected override Task<IQueryable<LayananTask>> ApplyQueryAsync(IQueryable<LayananTask> query)
        {
            var status = GetQueryString<string>("status");
            if (status == LayananTaskStatus.Submitted) // Proses berjalan
                query = query.Where(e => e.Status != LayananTaskStatus.Finished && e.Status != LayananTaskStatus.Revised && e.Status != LayananTaskStatus.Rejected);
            else if (status == LayananTaskStatus.Rejected) // Ditolak
                query = query.Where(e => e.Status == LayananTaskStatus.Rejected);
            else if (status == LayananTaskStatus.Revised) // Direvisi
                query = query.Where(e => e.Status == LayananTaskStatus.Revised);
            else if (status == LayananTaskStatus.Finished) // Selesai
                query = query.Where(e => e.Status == LayananTaskStatus.Finished);

            var keywords = GetQueryString<string>("keywords");
            if (!string.IsNullOrWhiteSpace(keywords))
                query = query.Where(e => EF.Functions.ILike(e.Number, "%" + keywords + "%") || EF.Functions.ILike(e.ApplicantId, "%" + keywords + "%"));

            var nib = userResolverService.GetNib();
            if (!string.IsNullOrWhiteSpace(nib))
                query = query.Where(e => e.ApplicantId == nib && e.ApplicantType == LayananTaskApplicantType.Company);

            var satkerCode = userResolverService.GetSatuanKerjaCode();
            var isPortAuthority = userResolverService.IsPortAuthorityHead();
            var isNavigationDistrict = userResolverService.IsNavigationDistrictHead();
            if (isPortAuthority || isNavigationDistrict)
                query = query.Where(e => e.SatuanKerjaCodes.Contains(satkerCode));

            query = query.AsNoTracking();

            return base.ApplyQueryAsync(query);
        }

    }
}
