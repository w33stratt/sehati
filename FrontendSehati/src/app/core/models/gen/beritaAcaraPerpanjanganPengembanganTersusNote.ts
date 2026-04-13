import { BeritaAcaraPerpanjanganPengembanganTersusStatus } from './beritaAcaraPerpanjanganPengembanganTersusStatus';
import { BeritaAcaraPerpanjanganPengembanganTersus } from './beritaAcaraPerpanjanganPengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengembanganTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: BeritaAcaraPerpanjanganPengembanganTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: BeritaAcaraPerpanjanganPengembanganTersus;
    fkEntityId?: number;
}
