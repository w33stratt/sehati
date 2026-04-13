import { TaskFollowUpDate } from './taskFollowUpDate';
import { TaskDueDate } from './taskDueDate';
import { TaskVariable } from './taskVariable';
import { TaskSort } from './taskSort';
import { TaskIncludeVariable } from './taskIncludeVariable';

export interface TaskSearchRequestDto { 
    state?: string;
    assigned?: boolean | null;
    assignee?: string;
    assignees?: string[];
    taskDefinitionId?: string;
    candidateGroup?: string;
    candidateUser?: string;
    processDefinitionKey?: string;
    processInstanceKey?: string;
    pageSize?: number | null;
    followUpDate?: TaskFollowUpDate;
    dueDate?: TaskDueDate;
    taskVariables?: TaskVariable[];
    tenantIds?: string[];
    sort?: TaskSort[];
    searchAfter?: string[];
    searchAfterOrEqual?: string[];
    searchBefore?: string[];
    searchBeforeOrEqual?: string[];
    includeVariables?: TaskIncludeVariable[];
}
