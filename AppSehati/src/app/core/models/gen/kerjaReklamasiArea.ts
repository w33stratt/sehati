import { KerjaReklamasiCoordinate } from './kerjaReklamasiCoordinate';
import { KerjaReklamasiLocation } from './kerjaReklamasiLocation';
import { BaseEntity } from './baseEntity';

export interface KerjaReklamasiArea extends BaseEntity<number> { 
    description?: string;
    coordinates?: KerjaReklamasiCoordinate[];
    entity?: KerjaReklamasiLocation;
    fkEntityId?: number;
}
