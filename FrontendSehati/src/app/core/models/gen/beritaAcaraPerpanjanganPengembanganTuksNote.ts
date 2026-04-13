import { BeritaAcaraPerpanjanganPengembanganTuksStatus } from './beritaAcaraPerpanjanganPengembanganTuksStatus';
import { BeritaAcaraPerpanjanganPengembanganTuks } from './beritaAcaraPerpanjanganPengembanganTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengembanganTuksNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: BeritaAcaraPerpanjanganPengembanganTuksStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: BeritaAcaraPerpanjanganPengembanganTuks;
    fkEntityId?: number;
}
