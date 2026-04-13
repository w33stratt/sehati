import { KerjaKerukReklamasi } from './kerjaKerukReklamasi';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukReklamasiReklamasiEquipment extends BaseEntity<number> { 
    name?: string;
    type?: string;
    capacity?: string;
    amount?: string;
    flag?: string;
    entity?: KerjaKerukReklamasi;
    fkEntityId?: number;
}
