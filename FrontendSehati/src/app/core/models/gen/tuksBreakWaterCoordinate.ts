import { Tuks } from './tuks';
import { BaseEntity } from './baseEntity';

export interface TuksBreakWaterCoordinate extends BaseEntity<number> { 
    latitudeDegree?: number;
    latitudeMinute?: number;
    latitudeSecond?: number;
    longitudeDegree?: number;
    longitudeMinute?: number;
    longitudeSecond?: number;
    order?: number;
    tuks?: Tuks;
    fkTuksId?: number;
}
