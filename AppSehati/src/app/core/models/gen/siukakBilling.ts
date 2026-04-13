import { Siukak } from './siukak';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface SiukakBilling extends BaseEntity<number> { 
    entity?: Siukak;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
