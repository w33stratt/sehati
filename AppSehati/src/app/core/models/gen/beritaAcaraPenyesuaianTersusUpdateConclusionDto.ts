import { BeritaAcaraPenyesuaianTersusDocument } from './beritaAcaraPenyesuaianTersusDocument';

export interface BeritaAcaraPenyesuaianTersusUpdateConclusionDto { 
    documents?: BeritaAcaraPenyesuaianTersusDocument[];
    conclusions?: string[];
    justifications?: string;
}
