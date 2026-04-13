import { BeritaAcaraPerpanjanganPembangunanTersusDocument } from './beritaAcaraPerpanjanganPembangunanTersusDocument';

export interface BeritaAcaraPerpanjanganPembangunanTersusUpdateConclusionDto { 
    documents?: BeritaAcaraPerpanjanganPembangunanTersusDocument[];
    conclusions?: string[];
    lateReason?: string;
}
