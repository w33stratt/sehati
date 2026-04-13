import { PerpanjanganPengembanganTuks } from './perpanjanganPengembanganTuks';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengembanganTuksChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PerpanjanganPengembanganTuks;
    fkEntityId?: number;
}
