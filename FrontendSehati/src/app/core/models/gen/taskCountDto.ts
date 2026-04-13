import { TaskDetailCountDto } from './taskDetailCountDto';

export interface TaskCountDto { 
    type?: number;
    count?: number;
    details?: TaskDetailCountDto[];
}
