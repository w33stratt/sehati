import { PerpanjanganPengoperasianTersusStatus } from './perpanjanganPengoperasianTersusStatus';
import { PerpanjanganPengoperasianTersus } from './perpanjanganPengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengoperasianTersusTransaction extends BaseEntity<number> { 
    status?: PerpanjanganPengoperasianTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PerpanjanganPengoperasianTersus;
    fkEntityId?: number;
}
