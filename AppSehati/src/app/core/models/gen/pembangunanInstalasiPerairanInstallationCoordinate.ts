import { PembangunanInstalasiPerairanInstallationLocation } from './pembangunanInstalasiPerairanInstallationLocation';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanInstallationCoordinate extends BaseEntity<number> { 
    latitudeDegree?: number;
    latitudeMinute?: number;
    latitudeSecond?: number;
    longitudeDegree?: number;
    longitudeMinute?: number;
    longitudeSecond?: number;
    order?: number;
    entity?: PembangunanInstalasiPerairanInstallationLocation;
    fkEntityId?: number;
}
