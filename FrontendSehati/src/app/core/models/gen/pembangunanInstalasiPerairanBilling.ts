import { PembangunanInstalasiPerairan } from './pembangunanInstalasiPerairan';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanBilling extends BaseEntity<number> { 
    entity?: PembangunanInstalasiPerairan;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
