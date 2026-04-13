import { PembangunanTersus } from './pembangunanTersus';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PembangunanTersusBilling extends BaseEntity<number> { 
    entity?: PembangunanTersus;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
