import { BeritaAcaraPerpanjanganPengoperasianTuksStatus } from './beritaAcaraPerpanjanganPengoperasianTuksStatus';
import { BeritaAcaraPerpanjanganPengoperasianTuks } from './beritaAcaraPerpanjanganPengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengoperasianTuksTransaction extends BaseEntity<number> { 
    status?: BeritaAcaraPerpanjanganPengoperasianTuksStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: BeritaAcaraPerpanjanganPengoperasianTuks;
    fkEntityId?: number;
}
