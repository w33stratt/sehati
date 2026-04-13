import { PengoperasianTuksStatus } from './pengoperasianTuksStatus';
import { PengoperasianTuks } from './pengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface PengoperasianTuksTransaction extends BaseEntity<number> { 
    status?: PengoperasianTuksStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PengoperasianTuks;
    fkEntityId?: number;
}
