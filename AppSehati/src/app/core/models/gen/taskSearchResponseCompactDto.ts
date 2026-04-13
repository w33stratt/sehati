import { TaskSearchResponseVariable } from './taskSearchResponseVariable';

export interface TaskSearchResponseCompactDto { 
    id?: string;
    name?: string;
    taskDefinitionId?: string;
    processName?: string;
    creationDate?: string;
    completionDate?: string;
    assignee?: string;
    sortValues?: string[];
    variables?: TaskSearchResponseVariable[];
}
