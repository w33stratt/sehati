import { KerjaKeruk } from './kerjaKeruk';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukEquipment extends BaseEntity<number> { 
    name?: string;
    type?: string;
    capacity?: string;
    amount?: string;
    flag?: string;
    entity?: KerjaKeruk;
    fkEntityId?: number;
}
