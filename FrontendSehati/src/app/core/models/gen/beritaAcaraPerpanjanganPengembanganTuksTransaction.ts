import { BeritaAcaraPerpanjanganPengembanganTuksStatus } from './beritaAcaraPerpanjanganPengembanganTuksStatus';
import { BeritaAcaraPerpanjanganPengembanganTuks } from './beritaAcaraPerpanjanganPengembanganTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengembanganTuksTransaction extends BaseEntity<number> { 
    status?: BeritaAcaraPerpanjanganPengembanganTuksStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: BeritaAcaraPerpanjanganPengembanganTuks;
    fkEntityId?: number;
}
