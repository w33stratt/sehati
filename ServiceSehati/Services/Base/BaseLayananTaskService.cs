using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Model.Task;
using ServiceSehati.Data;
using ServiceSehati.Services.Interfaces;
using System.Linq;
using System.Linq.Dynamic.Core;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Base;

public class BaseLayananTaskService : ILayananTaskService
{
    protected readonly SehatiDbContext dbContext;
    protected readonly ILogger<BaseLayananTaskService> logger;

    public BaseLayananTaskService(
        SehatiDbContext dbContext,
        ILogger<BaseLayananTaskService> logger
    )
    {
        this.dbContext = dbContext;
        this.logger = logger;
    }

    public async Task<LayananTask> SendTaskAsync(LayananTask model)
    {
        var task = await dbContext.Set<LayananTask>()
            .Where(e => e.Number == model.Number)
            .SingleOrDefaultAsync();

        task ??= new LayananTask();
        task.Number = task.Number ?? model.Number;
        task.ApplicantId = task.ApplicantId ?? model.ApplicantId;
        task.ApplicantType = task.ApplicantType ?? model.ApplicantType ?? "company";
        task.LayananType = task.LayananType ?? model.LayananType;
        task.SatuanKerjaCodes = model.SatuanKerjaCodes.Length > 0 ? model.SatuanKerjaCodes : task.SatuanKerjaCodes;
        task.Status = model.Status;

        dbContext.Update(task);
        await dbContext.SaveChangesAsync();
        return task;
    }    
}
