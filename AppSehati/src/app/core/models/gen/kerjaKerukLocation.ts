import { KerjaKerukArea } from './kerjaKerukArea';
import { KerjaKeruk } from './kerjaKeruk';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukLocation extends BaseEntity<number> { 
    description?: string;
    areas?: KerjaKerukArea[];
    entity?: KerjaKeruk;
    fkEntityId?: number;
}
