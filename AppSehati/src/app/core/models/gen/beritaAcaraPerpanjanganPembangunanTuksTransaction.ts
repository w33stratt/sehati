import { BeritaAcaraPerpanjanganPembangunanTuksStatus } from './beritaAcaraPerpanjanganPembangunanTuksStatus';
import { BeritaAcaraPerpanjanganPembangunanTuks } from './beritaAcaraPerpanjanganPembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPembangunanTuksTransaction extends BaseEntity<number> { 
    status?: BeritaAcaraPerpanjanganPembangunanTuksStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: BeritaAcaraPerpanjanganPembangunanTuks;
    fkEntityId?: number;
}
