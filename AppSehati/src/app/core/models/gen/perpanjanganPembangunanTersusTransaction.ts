import { PerpanjanganPembangunanTersusStatus } from './perpanjanganPembangunanTersusStatus';
import { PerpanjanganPembangunanTersus } from './perpanjanganPembangunanTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPembangunanTersusTransaction extends BaseEntity<number> { 
    status?: PerpanjanganPembangunanTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PerpanjanganPembangunanTersus;
    fkEntityId?: number;
}
