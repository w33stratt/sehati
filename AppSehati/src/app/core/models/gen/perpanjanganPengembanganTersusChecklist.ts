import { PerpanjanganPengembanganTersus } from './perpanjanganPengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengembanganTersusChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PerpanjanganPengembanganTersus;
    fkEntityId?: number;
}
