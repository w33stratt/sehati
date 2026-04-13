import { BeritaAcaraPerpanjanganPengoperasianTersusStatus } from './beritaAcaraPerpanjanganPengoperasianTersusStatus';
import { BeritaAcaraPerpanjanganPengoperasianTersus } from './beritaAcaraPerpanjanganPengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengoperasianTersusTransaction extends BaseEntity<number> { 
    status?: BeritaAcaraPerpanjanganPengoperasianTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: BeritaAcaraPerpanjanganPengoperasianTersus;
    fkEntityId?: number;
}
