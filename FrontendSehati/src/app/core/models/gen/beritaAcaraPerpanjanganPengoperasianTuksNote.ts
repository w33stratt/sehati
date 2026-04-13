import { BeritaAcaraPerpanjanganPengoperasianTuksStatus } from './beritaAcaraPerpanjanganPengoperasianTuksStatus';
import { BeritaAcaraPerpanjanganPengoperasianTuks } from './beritaAcaraPerpanjanganPengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengoperasianTuksNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: BeritaAcaraPerpanjanganPengoperasianTuksStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: BeritaAcaraPerpanjanganPengoperasianTuks;
    fkEntityId?: number;
}
