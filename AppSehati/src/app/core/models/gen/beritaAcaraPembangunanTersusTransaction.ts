import { BeritaAcaraPembangunanTersusStatus } from './beritaAcaraPembangunanTersusStatus';
import { BeritaAcaraPembangunanTersus } from './beritaAcaraPembangunanTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPembangunanTersusTransaction extends BaseEntity<number> { 
    status?: BeritaAcaraPembangunanTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: BeritaAcaraPembangunanTersus;
    fkEntityId?: number;
}
