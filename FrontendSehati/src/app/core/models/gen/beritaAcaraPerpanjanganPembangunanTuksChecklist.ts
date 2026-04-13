import { BeritaAcaraPerpanjanganPembangunanTuks } from './beritaAcaraPerpanjanganPembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPembangunanTuksChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: BeritaAcaraPerpanjanganPembangunanTuks;
    fkEntityId?: number;
}
