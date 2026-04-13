import { KerjaKeruk } from './kerjaKeruk';
import { SatuanKerja } from './satuanKerja';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukAuditor extends BaseEntity<number> { 
    entity?: KerjaKeruk;
    fkEntityId?: number;
    auditor?: SatuanKerja;
    fkAuditorId?: string;
}
