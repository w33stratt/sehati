import { KerjaKeruk } from './kerjaKeruk';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukEsignLog extends BaseEntity<number> { 
    logDate?: Date | null;
    signer?: string;
    succeed?: boolean;
    message?: string;
    entity?: KerjaKeruk;
    fkEntityId?: number;
}
