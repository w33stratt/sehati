using MicrovacWebCore;
using Model;
using Model.Common;
using Model.Layanan;
using Model.Layanan.Dto;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Interfaces;

public interface ILayananEvaluatorService<TModel, TLayananEvaluator, TLayananChecklist>
    where TModel : class, IModel<long>, new()
    where TLayananEvaluator : class, IAuditableEntity, ILayananEvaluator<TModel, long>, new()
    where TLayananChecklist : class, IModel<long>, IAuditableEntity, ILayananChecklist<TModel, long>, new()
{
    public Task<List<SehatiUser>> GetAllActiveEvaluatorsAsync(string evaluatorRole);
    public Task<SehatiUser> GetLeastTaskedEvaluatorAsync(string evaluatorRole, int pastDays);
    public Task AssignEvaluatorAsync(long entityId, AssignEvaluatorDto model);
    public Task CreateChecklistsAsync(long entityId, LayananType layananType);
    public Task UpdateChecklistsAsync(long entityId, LayananType layananType, List<TLayananChecklist> newChecklists);
    public Task<List<TLayananChecklist>> GetAllChecklistsAsync(long entityId);
}
