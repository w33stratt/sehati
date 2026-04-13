import { ApprovalStatus } from './approvalStatus';

export interface ApproveTaskDto { 
    taskId?: string;
    status?: ApprovalStatus;
    note?: string;
    passphrase?: string;
}
