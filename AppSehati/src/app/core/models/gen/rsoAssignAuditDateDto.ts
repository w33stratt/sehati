import { RsoDocument } from './rsoDocument';

export interface RsoAssignAuditDateDto { 
    document?: RsoDocument;
    date?: Date;
    auditType?: string;
    location?: string;
}
