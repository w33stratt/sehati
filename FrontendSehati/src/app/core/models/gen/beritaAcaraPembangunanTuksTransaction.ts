import { BeritaAcaraPembangunanTuksStatus } from './beritaAcaraPembangunanTuksStatus';
import { BeritaAcaraPembangunanTuks } from './beritaAcaraPembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPembangunanTuksTransaction extends BaseEntity<number> { 
    status?: BeritaAcaraPembangunanTuksStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: BeritaAcaraPembangunanTuks;
    fkEntityId?: number;
}
