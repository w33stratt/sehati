import { BeritaAcaraPengoperasianTuksStatus } from './beritaAcaraPengoperasianTuksStatus';
import { BeritaAcaraPengoperasianTuks } from './beritaAcaraPengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengoperasianTuksTransaction extends BaseEntity<number> { 
    status?: BeritaAcaraPengoperasianTuksStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: BeritaAcaraPengoperasianTuks;
    fkEntityId?: number;
}
