import { PembangunanInstalasiPerairanBuildingLocation } from './pembangunanInstalasiPerairanBuildingLocation';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanBuildingCoordinate extends BaseEntity<number> { 
    latitudeDegree?: number;
    latitudeMinute?: number;
    latitudeSecond?: number;
    longitudeDegree?: number;
    longitudeMinute?: number;
    longitudeSecond?: number;
    order?: number;
    entity?: PembangunanInstalasiPerairanBuildingLocation;
    fkEntityId?: number;
}
