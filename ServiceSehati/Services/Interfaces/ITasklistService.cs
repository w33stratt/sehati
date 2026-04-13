using Model.Camunda;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace ServiceSehati.Services.Interfaces
{
    public interface ITasklistService
    {
        Task<TaskResponseDto> Get(string taskId);
        Task<List<TaskSearchResponseDto>> Search(TaskSearchRequestDto searchRequest);
        Task<TaskResponseDto> Complete(string taskId, TaskCompleteRequestDto completeRequest);        
    }
}
