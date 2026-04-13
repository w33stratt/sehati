import { SuttCoordinate } from './suttCoordinate';
import { Sutt } from './sutt';
import { BaseEntity } from './baseEntity';

export interface SuttLocation extends BaseEntity<number> { 
    description?: string;
    coordinates?: SuttCoordinate[];
    entity?: Sutt;
    fkEntityId?: number;
}
