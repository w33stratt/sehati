import { PerpanjanganPengembanganTersus } from './perpanjanganPengembanganTersus';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengembanganTersusBilling extends BaseEntity<number> { 
    entity?: PerpanjanganPengembanganTersus;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
