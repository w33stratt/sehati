import { KerjaKerukReklamasi } from './kerjaKerukReklamasi';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukReklamasiEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: KerjaKerukReklamasi;
    fkEntityId?: number;
}
