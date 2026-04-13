import { KerjaKerukReklamasi } from './kerjaKerukReklamasi';
import { Region } from './region';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukReklamasiReklamasiRegion extends BaseEntity<number> { 
    description?: string;
    entity?: KerjaKerukReklamasi;
    fkEntityId?: number;
    region?: Region;
    fkRegionId?: string;
}
