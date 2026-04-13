import { Salvage } from './salvage';
import { SatuanKerja } from './satuanKerja';
import { BaseEntity } from './baseEntity';

export interface SalvageAuditor extends BaseEntity<number> { 
    entity?: Salvage;
    fkEntityId?: number;
    auditor?: SatuanKerja;
    fkAuditorId?: string;
}
