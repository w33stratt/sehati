import { PerpanjanganPengembanganTuks } from './perpanjanganPengembanganTuks';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengembanganTuksBilling extends BaseEntity<number> { 
    entity?: PerpanjanganPengembanganTuks;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
