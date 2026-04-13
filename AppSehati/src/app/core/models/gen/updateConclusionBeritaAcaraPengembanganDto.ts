import { BeritaAcaraPengembanganTersusDocument } from './beritaAcaraPengembanganTersusDocument';

export interface UpdateConclusionBeritaAcaraPengembanganDto { 
    documents?: BeritaAcaraPengembanganTersusDocument[];
    conclusions?: string[];
}
