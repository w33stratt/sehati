import { LayananDocumentDto } from './layananDocumentDto';

export interface UpdateAuditorDto { 
    document?: LayananDocumentDto;
    employeeIds?: string[];
}
