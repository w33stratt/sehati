import { BeritaAcaraPerpanjanganPembangunanTersusStatus } from './beritaAcaraPerpanjanganPembangunanTersusStatus';
import { BeritaAcaraPerpanjanganPembangunanTersus } from './beritaAcaraPerpanjanganPembangunanTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPembangunanTersusTransaction extends BaseEntity<number> { 
    status?: BeritaAcaraPerpanjanganPembangunanTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: BeritaAcaraPerpanjanganPembangunanTersus;
    fkEntityId?: number;
}
