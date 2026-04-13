import { KerjaKeruk } from './kerjaKeruk';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukBilling extends BaseEntity<number> { 
    entity?: KerjaKeruk;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
