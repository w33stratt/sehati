using Model.Task;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Interfaces;
public interface ILayananTaskService
{
    public Task<LayananTask> SendTaskAsync(LayananTask model);
}
