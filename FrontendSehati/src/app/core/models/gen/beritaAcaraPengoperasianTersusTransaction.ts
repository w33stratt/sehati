import { BeritaAcaraPengoperasianTersusStatus } from './beritaAcaraPengoperasianTersusStatus';
import { BeritaAcaraPengoperasianTersus } from './beritaAcaraPengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengoperasianTersusTransaction extends BaseEntity<number> { 
    status?: BeritaAcaraPengoperasianTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: BeritaAcaraPengoperasianTersus;
    fkEntityId?: number;
}
