import { PerpanjanganTersusStatus } from './perpanjanganTersusStatus';
import { PerpanjanganTersus } from './perpanjanganTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganTersusTransaction extends BaseEntity<number> { 
    status?: PerpanjanganTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PerpanjanganTersus;
    fkEntityId?: number;
}
