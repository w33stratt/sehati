using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using Model;
using Model.Common;
using Model.Layanan;
using Model.Layanan.Dto;
using ServiceSehati.Data;
using ServiceSehati.Services.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Dynamic.Core;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Base;

public class BaseLayananEvaluatorService<TModel, TLayananEvaluator, TLayananChecklist> : ILayananEvaluatorService<TModel, TLayananEvaluator, TLayananChecklist>
    where TModel : class, IModel<long>, new()
    where TLayananEvaluator : class, IAuditableEntity, ILayananEvaluator<TModel, long>, new()
    where TLayananChecklist : class, IModel<long>, IAuditableEntity, ILayananChecklist<TModel, long>, new()

{
    protected readonly SehatiDbContext dbContext;
    protected readonly ILogger<BaseLayananEvaluatorService<TModel, TLayananEvaluator, TLayananChecklist>> logger;

    public BaseLayananEvaluatorService(
        SehatiDbContext dbContext,
        ILogger<BaseLayananEvaluatorService<TModel, TLayananEvaluator, TLayananChecklist>> logger
        )
    {
        this.dbContext = dbContext;
        this.logger = logger;
    }

    public async Task<List<SehatiUser>> GetAllActiveEvaluatorsAsync(string evaluatorRole)
    {
        var inactiveEvaluatorIds = await dbContext.Set<UnavailableUser>()
            .Select(e => e.FkUserId)
            .AsNoTracking()
            .ToListAsync();

        var activeEvaluatorUsers = await dbContext.Set<SehatiUser>()
            .Include(e => e.Claims)
            .Include(e => e.Employee)
            .Where(e => e.Claims.Any(c => c.ClaimType == ClaimTypes.Role && c.ClaimValue == evaluatorRole))
            .Where(e => !inactiveEvaluatorIds.Contains(e.Id))
            .AsNoTracking()
            .ToListAsync();

        return activeEvaluatorUsers;
    }

    public async Task<SehatiUser> GetLeastTaskedEvaluatorAsync(string evaluatorRole, int pastDays = 14)
    {
        var activeEvaluatorUsers = await GetAllActiveEvaluatorsAsync(evaluatorRole);
        if (activeEvaluatorUsers.Count == 0)
            return null;

        var activeEvaluatorUserIds = activeEvaluatorUsers.Select(e => e.Id).ToList();
        var from = DateTime.UtcNow.AddDays(-Math.Abs(pastDays));

        // GET ALL EVALUATOR TASK COUNT IN THE PAST MONTHS
        var activeEvaluatorsWithTotalTask = await dbContext.Set<TLayananEvaluator>()
            .Where(e => e.IsDone == false)
            .Where(e => e.CreatedAt > from)
            .Where(e => activeEvaluatorUserIds.Contains(e.FkEvaluatorId))
            .GroupBy(e => e.FkEvaluatorId)
            .Select(g => new { FkEvaluatorId = g.Key, Count = g.Count() })
            .AsNoTracking()
            .ToDictionaryAsync(e => e.FkEvaluatorId, e => e.Count);

        // INITIALIZE ALL ACTIVE EVALUATORS WITH ZERO COUNT
        var allActiveEvaluatorUserIdsWithZeroTask = activeEvaluatorUserIds.ToDictionary(e => e, e => 0);

        // LEFT OUTER JOIN allActiveEvaluatorUserIdsWithTotalTask WITH evaluatorsWithTotalTask
        var allActiveEvaluatorUserIdsWithTotalTask = allActiveEvaluatorUserIdsWithZeroTask
                .GroupJoin(activeEvaluatorsWithTotalTask, zeroSet => zeroSet.Key, totalSet => totalSet.Key, (zeroValue, totalValue) => new { zeroValue, subGroup = totalValue.DefaultIfEmpty() })
                .Select(gj => new { gj.zeroValue.Key, Value = gj.subGroup?.FirstOrDefault().Value ?? gj.zeroValue.Value })
                .ToDictionary(e => e.Key, e => e.Value);

        var leastTaskedEvaluatorId = allActiveEvaluatorUserIdsWithTotalTask
            .OrderBy(kvp => kvp.Value)
            .Select(kvp => kvp.Key)
            .FirstOrDefault();

        return activeEvaluatorUsers.First(e => e.Id == leastTaskedEvaluatorId);
    }

    public async Task AssignEvaluatorAsync(long entityId, AssignEvaluatorDto model)
    {
        using var transaction = await dbContext.Database.BeginTransactionAsync();
        try
        {
            var evaluators = await dbContext.Set<TLayananEvaluator>()
                .Where(e => e.FkEntityId == entityId)
                .ToListAsync();

            var newEvaluators = model.EmployeeUserIds.Select(employeeId =>
                new TLayananEvaluator
                {
                    Id = 0,
                    IsLeader = employeeId == model.LeaderEmployeeUserId,
                    IsDone = false,
                    FkEvaluatorId = employeeId,
                    FkEntityId = entityId,
                }
            );

            dbContext.RemoveRange(evaluators);
            dbContext.AddRange(newEvaluators);
            await dbContext.SaveChangesAsync();
            await transaction.CommitAsync();
        }
        catch (Exception)
        {
            await transaction.RollbackAsync();
            throw;
        }
    }

    public async Task<List<TLayananChecklist>> GetAllChecklistsAsync(long entityId)
    {
        return await dbContext.Set<TLayananChecklist>()
            .Where(e => e.FkEntityId == entityId)
            .ToListAsync();
    }

    public async Task CreateChecklistsAsync(long entityId, LayananType layananType)
    {
        var layananChecklists = await dbContext.Set<LayananChecklist>()
            .Where(e => e.Type == layananType)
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

    public async Task UpdateChecklistsAsync(long entityId, LayananType layananType, List<TLayananChecklist> newChecklists)
    {
        var validLayananChecklistKeys = await dbContext.Set<LayananChecklist>()
            .Where(e => e.Type == layananType)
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
