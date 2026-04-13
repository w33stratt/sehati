import { KerjaReklamasi } from './kerjaReklamasi';
import { BaseEntity } from './baseEntity';

export interface KerjaReklamasiEquipment extends BaseEntity<number> { 
    name?: string;
    type?: string;
    capacity?: string;
    amount?: string;
    flag?: string;
    entity?: KerjaReklamasi;
    fkEntityId?: number;
}
