import { KerjaKerukReklamasiCoordinate } from './kerjaKerukReklamasiCoordinate';
import { KerjaKerukReklamasiLocation } from './kerjaKerukReklamasiLocation';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukReklamasiArea extends BaseEntity<number> { 
    description?: string;
    coordinates?: KerjaKerukReklamasiCoordinate[];
    entity?: KerjaKerukReklamasiLocation;
    fkEntityId?: number;
}
