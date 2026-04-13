import { PengoperasianTersusStatus } from './pengoperasianTersusStatus';
import { PengoperasianTersus } from './pengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface PengoperasianTersusTransaction extends BaseEntity<number> { 
    status?: PengoperasianTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PengoperasianTersus;
    fkEntityId?: number;
}
