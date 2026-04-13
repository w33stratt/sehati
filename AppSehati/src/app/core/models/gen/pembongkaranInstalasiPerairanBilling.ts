import { PembongkaranInstalasiPerairan } from './pembongkaranInstalasiPerairan';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PembongkaranInstalasiPerairanBilling extends BaseEntity<number> { 
    entity?: PembongkaranInstalasiPerairan;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
