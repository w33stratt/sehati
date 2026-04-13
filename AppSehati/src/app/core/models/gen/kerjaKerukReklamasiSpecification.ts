import { KerjaKerukReklamasiActivity } from './kerjaKerukReklamasiActivity';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukReklamasiSpecification extends BaseEntity<number> { 
    poolDepth?: number;
    channelDepth?: number;
    slope?: number;
    materialVolume?: number;
    remainingMaterialVolume?: number | null;
    entity?: KerjaKerukReklamasiActivity;
    fkEntityId?: number;
}
