import { SiukakDocument } from './siukakDocument';

export interface SiukakUpdateConclusionDto {
    document?: SiukakDocument;
    conclusions?: string[];
}
