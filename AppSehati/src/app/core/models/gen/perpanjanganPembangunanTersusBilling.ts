import { PerpanjanganPembangunanTersus } from './perpanjanganPembangunanTersus';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPembangunanTersusBilling extends BaseEntity<number> { 
    entity?: PerpanjanganPembangunanTersus;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
