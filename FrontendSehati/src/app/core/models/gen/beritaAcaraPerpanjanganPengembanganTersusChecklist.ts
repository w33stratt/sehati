import { BeritaAcaraPerpanjanganPengembanganTersus } from './beritaAcaraPerpanjanganPengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengembanganTersusChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: BeritaAcaraPerpanjanganPengembanganTersus;
    fkEntityId?: number;
}
