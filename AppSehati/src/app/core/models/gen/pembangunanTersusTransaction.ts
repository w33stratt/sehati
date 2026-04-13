import { PembangunanTersusStatus } from './pembangunanTersusStatus';
import { PembangunanTersus } from './pembangunanTersus';
import { BaseEntity } from './baseEntity';

export interface PembangunanTersusTransaction extends BaseEntity<number> { 
    status?: PembangunanTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PembangunanTersus;
    fkEntityId?: number;
}
