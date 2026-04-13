import { KerjaReklamasiStatus } from './kerjaReklamasiStatus';
import { KerjaReklamasi } from './kerjaReklamasi';
import { BaseEntity } from './baseEntity';

export interface KerjaReklamasiNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: KerjaReklamasiStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: KerjaReklamasi;
    fkEntityId?: number;
}
