import { SuttStatus } from './suttStatus';
import { Sutt } from './sutt';
import { BaseEntity } from './baseEntity';

export interface SuttTransaction extends BaseEntity<number> { 
    status?: SuttStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: Sutt;
    fkEntityId?: number;
}
