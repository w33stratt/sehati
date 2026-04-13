import { PengembanganTersus } from './pengembanganTersus';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PengembanganTersusBilling extends BaseEntity<number> { 
    entity?: PengembanganTersus;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
