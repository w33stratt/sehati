import { BeritaAcaraPengoperasianTersusDocument } from './beritaAcaraPengoperasianTersusDocument';

export interface BeritaAcaraPengoperasianTersusUpdateConclusionDto { 
    documents?: BeritaAcaraPengoperasianTersusDocument[];
    conclusions?: string[];
    partialReason?: string;
    castOffTestVesselName?: string;
    castOffTestVesselWeight?: string;
    castOffTestVesselLength?: string;
    castOffTestVesselDraft?: string;
}
