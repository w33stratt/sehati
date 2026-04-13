import { RsoStatus } from './rsoStatus';
import { Rso } from './rso';
import { BaseEntity } from './baseEntity';

export interface RsoTransaction extends BaseEntity<number> { 
    status?: RsoStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: Rso;
    fkEntityId?: number;
}
