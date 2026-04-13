import { KerjaKerukStatus } from './kerjaKerukStatus';
import { KerjaKeruk } from './kerjaKeruk';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukTransaction extends BaseEntity<number> { 
    status?: KerjaKerukStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: KerjaKeruk;
    fkEntityId?: number;
}
