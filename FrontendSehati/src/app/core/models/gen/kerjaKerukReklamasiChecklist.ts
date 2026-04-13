import { KerjaKerukReklamasi } from './kerjaKerukReklamasi';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukReklamasiChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: KerjaKerukReklamasi;
    fkEntityId?: number;
}
