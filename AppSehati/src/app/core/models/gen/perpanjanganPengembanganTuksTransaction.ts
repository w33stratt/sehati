import { PerpanjanganPengembanganTuksStatus } from './perpanjanganPengembanganTuksStatus';
import { PerpanjanganPengembanganTuks } from './perpanjanganPengembanganTuks';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengembanganTuksTransaction extends BaseEntity<number> { 
    status?: PerpanjanganPengembanganTuksStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PerpanjanganPengembanganTuks;
    fkEntityId?: number;
}
