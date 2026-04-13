using MicrovacWebCore;
using Model;
using Model.Common;
using Model.Layanan;
using Model.Layanan.Dto;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Interfaces;

public interface ILayananChecklistService<TModel, TLayananChecklist>
    where TModel : class, IModel<long>, new()
    where TLayananChecklist : class, IModel<long>, IAuditableEntity, ILayananChecklist<TModel, long>, new()
{
    public LayananType LayananType { get; set; }
    public Task CreateChecklistsAsync(long entityId);
    public Task UpdateChecklistsAsync(long entityId, List<TLayananChecklist> newChecklists);
    public Task<List<TLayananChecklist>> GetAllChecklistsAsync(long entityId);
}
