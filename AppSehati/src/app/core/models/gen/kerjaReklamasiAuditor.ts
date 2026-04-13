import { KerjaReklamasi } from './kerjaReklamasi';
import { SatuanKerja } from './satuanKerja';
import { BaseEntity } from './baseEntity';

export interface KerjaReklamasiAuditor extends BaseEntity<number> { 
    entity?: KerjaReklamasi;
    fkEntityId?: number;
    auditor?: SatuanKerja;
    fkAuditorId?: string;
}
