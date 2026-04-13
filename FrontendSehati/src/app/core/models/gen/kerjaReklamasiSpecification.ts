import { KerjaReklamasiActivity } from './kerjaReklamasiActivity';
import { BaseEntity } from './baseEntity';

export interface KerjaReklamasiSpecification extends BaseEntity<number> { 
    poolDepth?: number;
    channelDepth?: number;
    slope?: number;
    entity?: KerjaReklamasiActivity;
    fkEntityId?: number;
}
