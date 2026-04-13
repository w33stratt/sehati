import { KerjaKerukReklamasiStatus } from './kerjaKerukReklamasiStatus';
import { KerjaKerukReklamasi } from './kerjaKerukReklamasi';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukReklamasiNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: KerjaKerukReklamasiStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: KerjaKerukReklamasi;
    fkEntityId?: number;
}
