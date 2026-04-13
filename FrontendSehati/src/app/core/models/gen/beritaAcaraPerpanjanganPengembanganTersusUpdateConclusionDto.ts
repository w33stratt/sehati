import { BeritaAcaraPerpanjanganPengembanganTersusDocument } from './beritaAcaraPerpanjanganPengembanganTersusDocument';

export interface BeritaAcaraPerpanjanganPengembanganTersusUpdateConclusionDto { 
    documents?: BeritaAcaraPerpanjanganPengembanganTersusDocument[];
    conclusions?: string[];
    lateReason?: string;
}
