import { BeritaAcaraPerpanjanganPengembanganTersusStatus } from './beritaAcaraPerpanjanganPengembanganTersusStatus';
import { BeritaAcaraPerpanjanganPengembanganTersus } from './beritaAcaraPerpanjanganPengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengembanganTersusTransaction extends BaseEntity<number> { 
    status?: BeritaAcaraPerpanjanganPengembanganTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: BeritaAcaraPerpanjanganPengembanganTersus;
    fkEntityId?: number;
}
