using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
using Model.Common;
using Model.Layanan;
using ServiceSehati.Data;
using ServiceSehati.Services.Interfaces;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Dynamic.Core;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Base;

public class BaseLayananChecklistService<TModel, TLayananChecklist> : ILayananChecklistService<TModel, TLayananChecklist>
    where TModel : class, IModel<long>, new()
    where TLayananChecklist : class, IModel<long>, IAuditableEntity, ILayananChecklist<TModel, long>, new()

{
    private readonly SehatiDbContext dbContext;
    private readonly ILogger<BaseLayananChecklistService<TModel, TLayananChecklist>> logger;
    public LayananType LayananType { get; set; }

    public BaseLayananChecklistService(
        SehatiDbContext dbContext,
        ILogger<BaseLayananChecklistService<TModel, TLayananChecklist>> logger
        )
    {
        this.dbContext = dbContext;
        this.logger = logger;
    }
   
    public async Task<List<TLayananChecklist>> GetAllChecklistsAsync(long entityId)
    {
        return await dbContext.Set<TLayananChecklist>()
            .Where(e => e.FkEntityId == entityId)
            .ToListAsync();
    }

    public async Task CreateChecklistsAsync(long entityId)
    {
        var layananChecklists = await dbContext.Set<LayananChecklist>()
            .Where(e => e.Type == LayananType)
            .OrderBy(e => e.Order)
            .ToListAsync();

        var checklists = layananChecklists.Select(e => new TLayananChecklist
        {
            Id = 0,
            Key = e.Key,
            IsValid = null,
            FkEntityId = entityId
        });

        dbContext.AddRange(checklists);
        await dbContext.SaveChangesAsync();
    }

    public async Task UpdateChecklistsAsync(long entityId, List<TLayananChecklist> newChecklists)
    {
        var validLayananChecklistKeys = await dbContext.Set<LayananChecklist>()
            .Where(e => e.Type == LayananType)
            .Select(e => e.Key)
            .ToListAsync();

        var checklists = await dbContext.Set<TLayananChecklist>()
            .Where(e => e.FkEntityId == entityId)
            .ToListAsync();

        dbContext.RemoveRange(checklists);

        var toBeInsertedChecklists = newChecklists
            .Where(e => validLayananChecklistKeys.Contains(e.Key))
            .ToList();

        foreach (var toBeInsertedChecklist in toBeInsertedChecklists)
        {
            toBeInsertedChecklist.Id = 0;
            toBeInsertedChecklist.FkEntityId = entityId;
        };

        dbContext.AddRange(toBeInsertedChecklists);
        await dbContext.SaveChangesAsync();
    }
}
