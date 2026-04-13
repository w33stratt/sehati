import { PemanfaatanInstalasiPerairan } from './pemanfaatanInstalasiPerairan';
import { SatuanKerja } from './satuanKerja';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanInstalasiPerairanAuditor extends BaseEntity<number> { 
    entity?: PemanfaatanInstalasiPerairan;
    fkEntityId?: number;
    auditor?: SatuanKerja;
    fkAuditorId?: string;
}
