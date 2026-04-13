using Microsoft.AspNetCore.Http;
using MicrovacWebCore;
using Model;
using Model.Camunda;
using Model.Layanan;
using Model.Layanan.Dto;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Zeebe.Client.Api.Responses;

namespace ServiceSehati.Services.Interfaces;

public interface ILayananService<TModel, TStatus, TTransaction, TNote> : ILayananService<TModel, long, TStatus, TTransaction, TNote>
    where TModel : class, IModel<long>, ICamundaModel<TStatus>, new()
    where TStatus : struct
    where TTransaction : class, ILayananTransaction<TModel, long, TStatus>, new()
    where TNote : class, ILayananNote<TModel, long, TStatus>, new()
{    
}

public interface ILayananService<TModel, TId, TStatus, TTransaction, TNote>
    where TModel : class, IModel<TId>, ICamundaModel<TStatus>, new()
    where TStatus : struct
    where TTransaction : class, ILayananTransaction<TModel, TId, TStatus>, new()
    where TNote : class, ILayananNote<TModel, TId, TStatus>, new()
{
    // CAMUNDA
    public Task<TaskResponseDto> GetTaskAsync(string taskId);
    public Task<List<TaskSearchResponseDto>> GetAllTasksAsync(IQueryCollection taskQueries);
    public Task<TStatus> HandleApprovalAsync(TModel model, ApprovalStatus approvalStatus, TStatus status, TStatus? returnStatus = null, Func<TModel, Task> reviseAsync = null, Func<TModel, Task> rejectAsync = null);
    public Task ApprovalSimpleAsync(TModel model, ApproveTaskDto approveModel, TStatus defaultStatus, TStatus? returnStatus = null, Func<TModel, Task> reviseAsync = null, Func<TModel, Task> rejectAsync = null, List<VariableInputDto> variables = null);
    public Task<IProcessInstanceResponse> StartWorkflowInstance(string bpmnProcessId, string variablesJson);
    public Task<ICancelProcessInstanceResponse> CancelWorkflowInstance(long processInstanceKey);
    public Task<TaskResponseDto> Complete(string taskId, TaskCompleteRequestDto request);
    public Task<bool> AuthorizeComplete(string taskId, string processInstanceKey, string taskDefinitionId);
    public Task<IPublishMessageResponse> SendMessageAsync(string messageName, string correlationKey, string variablesJson);
    public Task<ISetVariablesResponse> UpdateVariablesAsync(long processInstanceKey, string variablesJson);

    // TRANSACTIONS AND NOTE
    public TTransaction GetTransactionModel(long entityId, long processInstanceKey, long processInstanceVersion, TStatus status);
    public TTransaction GetTransactionModel(TModel model, TStatus status);
    public Task<IList<TNote>> GetAllNotesAsync(TId id, bool? isPublic = null, bool? isAction = null);
    public TNote GetNoteModel(TModel model, TStatus status, string note, string author, bool isPublic, bool isAction);

    // NUMBER COUNTER
    Task<string> GetNumberAsync(LayananType type, string satkerCode, bool isPermit = false);
}
