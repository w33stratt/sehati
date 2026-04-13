import { KerjaKerukActivity } from './kerjaKerukActivity';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukSpecification extends BaseEntity<number> { 
    poolDepth?: number;
    channelDepth?: number;
    slope?: number;
    materialVolume?: number;
    remainingMaterialVolume?: number | null;
    entity?: KerjaKerukActivity;
    fkEntityId?: number;
}
