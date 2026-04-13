import { Sutt } from './sutt';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface SuttBilling extends BaseEntity<number> { 
    entity?: Sutt;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
