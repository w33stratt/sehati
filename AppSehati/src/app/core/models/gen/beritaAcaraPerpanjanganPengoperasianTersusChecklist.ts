import { BeritaAcaraPerpanjanganPengoperasianTersus } from './beritaAcaraPerpanjanganPengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengoperasianTersusChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: BeritaAcaraPerpanjanganPengoperasianTersus;
    fkEntityId?: number;
}
