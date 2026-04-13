import { KerjaKerukReklamasi } from './kerjaKerukReklamasi';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukReklamasiBilling extends BaseEntity<number> { 
    entity?: KerjaKerukReklamasi;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
