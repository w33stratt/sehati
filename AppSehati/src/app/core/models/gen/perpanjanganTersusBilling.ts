import { PerpanjanganTersus } from './perpanjanganTersus';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganTersusBilling extends BaseEntity<number> { 
    entity?: PerpanjanganTersus;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
