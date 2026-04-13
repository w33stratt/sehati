import { BeritaAcaraPerpanjanganPengembanganTuks } from './beritaAcaraPerpanjanganPengembanganTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengembanganTuksChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: BeritaAcaraPerpanjanganPengembanganTuks;
    fkEntityId?: number;
}
