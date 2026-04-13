import { KerjaKerukReklamasi } from './kerjaKerukReklamasi';
import { SatuanKerja } from './satuanKerja';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukReklamasiAuditor extends BaseEntity<number> { 
    entity?: KerjaKerukReklamasi;
    fkEntityId?: number;
    auditor?: SatuanKerja;
    fkAuditorId?: string;
}
