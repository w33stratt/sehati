import { Rso } from './rso';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface RsoBilling extends BaseEntity<number> { 
    entity?: Rso;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
