import { BeritaAcaraPerpanjanganTersusDocument } from './beritaAcaraPerpanjanganTersusDocument';

export interface UpdateConclusionBeritaAcaraPerpanjanganDto { 
    documents?: BeritaAcaraPerpanjanganTersusDocument[];
    conclusions?: string[];
}
