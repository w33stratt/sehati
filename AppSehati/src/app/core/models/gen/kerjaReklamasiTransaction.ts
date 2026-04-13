import { KerjaReklamasiStatus } from './kerjaReklamasiStatus';
import { KerjaReklamasi } from './kerjaReklamasi';
import { BaseEntity } from './baseEntity';

export interface KerjaReklamasiTransaction extends BaseEntity<number> { 
    status?: KerjaReklamasiStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: KerjaReklamasi;
    fkEntityId?: number;
}
