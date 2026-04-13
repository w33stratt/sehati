import { BeritaAcaraPenyesuaianTuksDocument } from './beritaAcaraPenyesuaianTuksDocument';

export interface BeritaAcaraPenyesuaianTuksUpdateConclusionDto { 
    documents?: BeritaAcaraPenyesuaianTuksDocument[];
    conclusions?: string[];
    justifications?: string;
}
