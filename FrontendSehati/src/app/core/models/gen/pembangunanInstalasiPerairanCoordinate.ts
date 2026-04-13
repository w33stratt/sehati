import { PembangunanInstalasiPerairanLocation } from './pembangunanInstalasiPerairanLocation';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanCoordinate extends BaseEntity<number> { 
    latitudeDegree?: number;
    latitudeMinute?: number;
    latitudeSecond?: number;
    longitudeDegree?: number;
    longitudeMinute?: number;
    longitudeSecond?: number;
    entity?: PembangunanInstalasiPerairanLocation;
    fkEntityId?: number;
}
