import { PembangunanInstalasiPerairanBuildingCoordinate } from './pembangunanInstalasiPerairanBuildingCoordinate';
import { PembangunanInstalasiPerairan } from './pembangunanInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanBuildingLocation extends BaseEntity<number> { 
    description?: string;
    coordinates?: PembangunanInstalasiPerairanBuildingCoordinate[];
    entity?: PembangunanInstalasiPerairan;
    fkEntityId?: number;
}
