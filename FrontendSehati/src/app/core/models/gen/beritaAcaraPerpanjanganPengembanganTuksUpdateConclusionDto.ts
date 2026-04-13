import { BeritaAcaraPerpanjanganPengembanganTuksDocument } from './beritaAcaraPerpanjanganPengembanganTuksDocument';

export interface BeritaAcaraPerpanjanganPengembanganTuksUpdateConclusionDto { 
    documents?: BeritaAcaraPerpanjanganPengembanganTuksDocument[];
    conclusions?: string[];
    lateReason?: string;
}
