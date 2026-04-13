import { KerjaReklamasi } from './kerjaReklamasi';
import { BaseEntity } from './baseEntity';

export interface KerjaReklamasiChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: KerjaReklamasi;
    fkEntityId?: number;
}
