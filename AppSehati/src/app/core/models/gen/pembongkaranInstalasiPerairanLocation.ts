import { PembongkaranInstalasiPerairanCoordinate } from './pembongkaranInstalasiPerairanCoordinate';
import { PembongkaranInstalasiPerairan } from './pembongkaranInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PembongkaranInstalasiPerairanLocation extends BaseEntity<number> { 
    description?: string;
    coordinates?: PembongkaranInstalasiPerairanCoordinate[];
    entity?: PembongkaranInstalasiPerairan;
    fkEntityId?: number;
}
