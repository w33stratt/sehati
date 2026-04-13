import { KerjaKeruk } from './kerjaKeruk';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: KerjaKeruk;
    fkEntityId?: number;
}
