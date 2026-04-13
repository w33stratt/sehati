import { PemanfaatanInstalasiPerairan } from './pemanfaatanInstalasiPerairan';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanInstalasiPerairanBilling extends BaseEntity<number> { 
    entity?: PemanfaatanInstalasiPerairan;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
