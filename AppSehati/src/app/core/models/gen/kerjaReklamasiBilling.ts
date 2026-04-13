import { KerjaReklamasi } from './kerjaReklamasi';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface KerjaReklamasiBilling extends BaseEntity<number> { 
    entity?: KerjaReklamasi;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
