import { PerpanjanganPengoperasianTersus } from './perpanjanganPengoperasianTersus';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengoperasianTersusBilling extends BaseEntity<number> { 
    entity?: PerpanjanganPengoperasianTersus;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
