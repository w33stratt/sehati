import { BeritaAcaraPerpanjanganPengoperasianTuks } from './beritaAcaraPerpanjanganPengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengoperasianTuksChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: BeritaAcaraPerpanjanganPengoperasianTuks;
    fkEntityId?: number;
}
