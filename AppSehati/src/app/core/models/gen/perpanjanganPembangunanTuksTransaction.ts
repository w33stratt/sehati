import { PerpanjanganPembangunanTuksStatus } from './perpanjanganPembangunanTuksStatus';
import { PerpanjanganPembangunanTuks } from './perpanjanganPembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPembangunanTuksTransaction extends BaseEntity<number> { 
    status?: PerpanjanganPembangunanTuksStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PerpanjanganPembangunanTuks;
    fkEntityId?: number;
}
