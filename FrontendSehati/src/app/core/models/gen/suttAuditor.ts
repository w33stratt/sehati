import { Sutt } from './sutt';
import { SatuanKerja } from './satuanKerja';
import { BaseEntity } from './baseEntity';

export interface SuttAuditor extends BaseEntity<number> { 
    entity?: Sutt;
    fkEntityId?: number;
    auditor?: SatuanKerja;
    fkAuditorId?: string;
}
