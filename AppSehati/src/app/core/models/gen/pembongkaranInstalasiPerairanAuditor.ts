import { PembongkaranInstalasiPerairan } from './pembongkaranInstalasiPerairan';
import { SatuanKerja } from './satuanKerja';
import { BaseEntity } from './baseEntity';

export interface PembongkaranInstalasiPerairanAuditor extends BaseEntity<number> { 
    entity?: PembongkaranInstalasiPerairan;
    fkEntityId?: number;
    auditor?: SatuanKerja;
    fkAuditorId?: string;
}
