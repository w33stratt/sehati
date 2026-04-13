import { PembongkaranInstalasiPerairanLocation } from './pembongkaranInstalasiPerairanLocation';
import { BaseEntity } from './baseEntity';

export interface PembongkaranInstalasiPerairanCoordinate extends BaseEntity<number> { 
    latitudeDegree?: number;
    latitudeMinute?: number;
    latitudeSecond?: number;
    longitudeDegree?: number;
    longitudeMinute?: number;
    longitudeSecond?: number;
    order?: number;
    entity?: PembongkaranInstalasiPerairanLocation;
    fkEntityId?: number;
}
