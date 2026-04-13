import { PembangunanInstalasiPerairan } from './pembangunanInstalasiPerairan';
import { SatuanKerja } from './satuanKerja';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanAuditor extends BaseEntity<number> { 
    entity?: PembangunanInstalasiPerairan;
    fkEntityId?: number;
    auditor?: SatuanKerja;
    fkAuditorId?: string;
}
