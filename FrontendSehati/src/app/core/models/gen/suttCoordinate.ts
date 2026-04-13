import { SuttLocation } from './suttLocation';
import { BaseEntity } from './baseEntity';

export interface SuttCoordinate extends BaseEntity<number> { 
    latitudeDegree?: number;
    latitudeMinute?: number;
    latitudeSecond?: number;
    longitudeDegree?: number;
    longitudeMinute?: number;
    longitudeSecond?: number;
    order?: number;
    entity?: SuttLocation;
    fkEntityId?: number;
}
