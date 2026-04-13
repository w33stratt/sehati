import { KerjaKerukCoordinate } from './kerjaKerukCoordinate';
import { KerjaKerukLocation } from './kerjaKerukLocation';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukArea extends BaseEntity<number> { 
    description?: string;
    coordinates?: KerjaKerukCoordinate[];
    entity?: KerjaKerukLocation;
    fkEntityId?: number;
}
