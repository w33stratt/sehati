import { KerjaReklamasi } from './kerjaReklamasi';
import { Region } from './region';
import { BaseEntity } from './baseEntity';

export interface KerjaReklamasiRegion extends BaseEntity<number> { 
    description?: string;
    entity?: KerjaReklamasi;
    fkEntityId?: number;
    region?: Region;
    fkRegionId?: string;
}
