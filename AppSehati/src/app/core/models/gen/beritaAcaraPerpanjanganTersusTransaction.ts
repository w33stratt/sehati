import { BeritaAcaraPerpanjanganTersusStatus } from './beritaAcaraPerpanjanganTersusStatus';
import { BeritaAcaraPerpanjanganTersus } from './beritaAcaraPerpanjanganTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganTersusTransaction extends BaseEntity<number> { 
    status?: BeritaAcaraPerpanjanganTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: BeritaAcaraPerpanjanganTersus;
    fkEntityId?: number;
}
