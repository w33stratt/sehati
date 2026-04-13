import { BeritaAcaraPerpanjanganPembangunanTuksDocument } from './beritaAcaraPerpanjanganPembangunanTuksDocument';

export interface BeritaAcaraPerpanjanganPembangunanTuksUpdateConclusionDto { 
    documents?: BeritaAcaraPerpanjanganPembangunanTuksDocument[];
    conclusions?: string[];
    lateReason?: string;
}
