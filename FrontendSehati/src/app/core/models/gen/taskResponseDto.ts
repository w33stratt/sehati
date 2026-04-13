

export interface TaskResponseDto { 
    id?: string;
    name?: string;
    taskDefinitionId?: string;
    processName?: string;
    creationDate?: string;
    completionDate?: string;
    assignee?: string;
    taskState?: string;
    formKey?: string;
    processDefinitionKey?: string;
    processInstanceKey?: string;
    tenantId?: string;
    dueDate?: Date | null;
    followUpDate?: Date | null;
    candidateGroups?: string[];
    candidateUsers?: string[];
}
