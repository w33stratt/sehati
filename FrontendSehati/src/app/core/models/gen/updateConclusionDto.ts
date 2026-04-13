import { LayananDocumentDto } from './layananDocumentDto';

export interface UpdateConclusionDto { 
    document?: LayananDocumentDto;
    conclusions?: string[];
}
