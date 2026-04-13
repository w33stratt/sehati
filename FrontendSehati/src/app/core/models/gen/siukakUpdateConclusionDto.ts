import { SiukakDocument } from './siukakDocument';

export interface SiukakUpdateConclusionDto { 
    documents?: SiukakDocument[];
    conclusions?: string[];
    isNc?: boolean;
}
