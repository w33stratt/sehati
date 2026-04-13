import { PerpanjanganPengembanganTersusStatus } from './perpanjanganPengembanganTersusStatus';
import { PerpanjanganPengembanganTersus } from './perpanjanganPengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengembanganTersusTransaction extends BaseEntity<number> { 
    status?: PerpanjanganPengembanganTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: PerpanjanganPengembanganTersus;
    fkEntityId?: number;
}
