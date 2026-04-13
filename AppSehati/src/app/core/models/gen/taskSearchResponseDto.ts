import { TaskSearchResponseVariable } from './taskSearchResponseVariable';

export interface TaskSearchResponseDto { 
    id?: string;
    name?: string;
    taskDefinitionId?: string;
    processName?: string;
    creationDate?: string;
    completionDate?: string;
    assignee?: string;
    taskState?: string;
    sortValues?: string[];
    isFirst?: boolean;
    formKey?: string;
    processDefinitionKey?: string;
    processInstanceKey?: string;
    tenantId?: string;
    dueDate?: Date | null;
    followUpDate?: Date | null;
    candidateGroups?: string[];
    candidateUsers?: string[];
    variables?: TaskSearchResponseVariable[];
}
