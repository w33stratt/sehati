import { KerjaKerukReklamasiStatus } from './kerjaKerukReklamasiStatus';
import { KerjaKerukReklamasi } from './kerjaKerukReklamasi';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukReklamasiTransaction extends BaseEntity<number> { 
    status?: KerjaKerukReklamasiStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: KerjaKerukReklamasi;
    fkEntityId?: number;
}
