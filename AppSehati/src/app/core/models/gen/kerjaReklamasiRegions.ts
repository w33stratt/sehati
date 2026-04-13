import { KerjaReklamasi } from './kerjaReklamasi';
import { Region } from './region';
import { BaseEntity } from './baseEntity';

export interface KerjaReklamasiRegions extends BaseEntity<number> { 
    description?: string;
    entity?: KerjaReklamasi;
    fkEntityId?: number;
    region?: Region;
    fkRegionId?: string;
}
