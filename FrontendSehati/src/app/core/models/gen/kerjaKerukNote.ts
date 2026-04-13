import { KerjaKerukStatus } from './kerjaKerukStatus';
import { KerjaKeruk } from './kerjaKeruk';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: KerjaKerukStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: KerjaKeruk;
    fkEntityId?: number;
}
