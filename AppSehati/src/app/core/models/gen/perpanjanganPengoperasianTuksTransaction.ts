import { PerpanjanganPengoperasianTuksStatus } from './perpanjanganPengoperasianTuksStatus';
import { PerpanjanganPengoperasianTuks } from './perpanjanganPengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengoperasianTuksTransaction extends BaseEntity<number> { 
    status?: PerpanjanganPengoperasianTuksStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PerpanjanganPengoperasianTuks;
    fkEntityId?: number;
}
