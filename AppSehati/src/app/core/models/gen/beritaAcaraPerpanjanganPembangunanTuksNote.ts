import { BeritaAcaraPerpanjanganPembangunanTuksStatus } from './beritaAcaraPerpanjanganPembangunanTuksStatus';
import { BeritaAcaraPerpanjanganPembangunanTuks } from './beritaAcaraPerpanjanganPembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPembangunanTuksNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: BeritaAcaraPerpanjanganPembangunanTuksStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: BeritaAcaraPerpanjanganPembangunanTuks;
    fkEntityId?: number;
}
