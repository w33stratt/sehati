import { KerjaKerukReklamasiArea } from './kerjaKerukReklamasiArea';
import { KerjaKerukReklamasi } from './kerjaKerukReklamasi';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukReklamasiLocation extends BaseEntity<number> { 
    description?: string;
    areas?: KerjaKerukReklamasiArea[];
    entity?: KerjaKerukReklamasi;
    fkEntityId?: number;
}
