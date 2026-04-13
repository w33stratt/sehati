import { PembangunanInstalasiPerairanCoordinate } from './pembangunanInstalasiPerairanCoordinate';
import { PembangunanInstalasiPerairan } from './pembangunanInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanLocation extends BaseEntity<number> { 
    description?: string;
    coordinates?: PembangunanInstalasiPerairanCoordinate[];
    entity?: PembangunanInstalasiPerairan;
    fkEntityId?: number;
}
