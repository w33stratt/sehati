import { BeritaAcaraPengoperasianTuksDocument } from './beritaAcaraPengoperasianTuksDocument';

export interface BeritaAcaraPengoperasianTuksUpdateConclusionDto { 
    documents?: BeritaAcaraPengoperasianTuksDocument[];
    conclusions?: string[];
    partialReason?: string;
    castOffTestVesselName?: string;
    castOffTestVesselWeight?: string;
    castOffTestVesselLength?: string;
    castOffTestVesselDraft?: string;
}
