import { KerjaReklamasiArea } from './kerjaReklamasiArea';
import { KerjaReklamasi } from './kerjaReklamasi';
import { BaseEntity } from './baseEntity';

export interface KerjaReklamasiLocation extends BaseEntity<number> { 
    description?: string;
    areas?: KerjaReklamasiArea[];
    entity?: KerjaReklamasi;
    fkEntityId?: number;
}
