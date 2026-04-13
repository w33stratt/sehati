import { KerjaKeruk } from './kerjaKeruk';
import { Region } from './region';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukRegion extends BaseEntity<number> { 
    description?: string;
    entity?: KerjaKeruk;
    fkEntityId?: number;
    region?: Region;
    fkRegionId?: string;
}
