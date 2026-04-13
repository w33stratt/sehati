using Model.Camunda;
using System.Threading.Tasks;
using Zeebe.Client.Api.Responses;

namespace ServiceSehati.Services.Interfaces
{
    public interface IZeebeService
    {
        Task<IDeployResourceResponse> Deploy(string modelFile);
        Task<ITopology> Status();
        Task<IProcessInstanceResponse> StartWorkflowInstance(string bpmnProcessId);
        Task<IProcessInstanceResponse> StartWorkflowInstance(string bpmnProcessId, string variablesJson);
        Task<ICancelProcessInstanceResponse> CancelWorkflowInstance(long processInstanceKey);
        Task<IPublishMessageResponse> SendMessage(string messageName, string correlationKey, string variablesJson);
        Task Complete(string taskId, ZeebeTaskCompleteRequestDto request);
        Task<ISetVariablesResponse> UpdateVariables(long processInstanceKey, string variablesJson);
    }
}
