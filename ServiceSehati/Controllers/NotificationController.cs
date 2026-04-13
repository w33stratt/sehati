using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
using Model.Notification;
using ServiceSehati.Data;
using ServiceSehati.Services;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers
{
    [Produces("application/json")]
    [Route("api/v1/notification")]
    [Authorize(Policy = "Bearer")]
    public class NotificationController : CrudControllerAsync<Notification, long>
    {
        private readonly ILogger<NotificationController> logger;
        private readonly IAuthorizationService authorizationService;
        private readonly UserResolverService userResolverService;

        public NotificationController(
            SehatiDbContext dbContext,
            ILogger<NotificationController> logger,
            IAuthorizationService authorizationService,
            UserResolverService userResolverService
        ) : base(dbContext)
        {
            this.logger = logger;
            this.authorizationService = authorizationService;
            this.userResolverService = userResolverService;
        }

        public override Task<IList<Notification>> GetAllAsync()
        {
            return base.GetAllAsync();
        }

        public override Task<long> CountAsync()
        {
            return base.CountAsync();
        }

        public override Task<Notification> GetAsync(long id)
        {
            return base.GetAsync(id);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PostAsync([FromBody] Notification model)
        {
            return base.PostAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> PutAsync([FromBody] Notification model)
        {
            return base.PutAsync(model);
        }

        [Authorize(Policy = SehatiRole.Administrator)]
        public override Task<long> DeleteAsync(long id)
        {
            return base.DeleteAsync(id);
        }

        protected override Task<IQueryable<Notification>> ApplyQueryAsync(IQueryable<Notification> query)
        {
            query = query.AsNoTracking();

            var userId = userResolverService.GetNameIdentifier();
            if (!string.IsNullOrWhiteSpace(userId))
                query = query.Where(e => e.FkUserId == userId);

            return base.ApplyQueryAsync(query);
        }
    }
}
