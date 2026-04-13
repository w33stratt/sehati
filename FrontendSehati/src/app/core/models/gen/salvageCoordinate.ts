import { Salvage } from './salvage';
import { BaseEntity } from './baseEntity';

export interface SalvageCoordinate extends BaseEntity<number> { 
    latitudeDegree?: number;
    latitudeMinute?: number;
    latitudeSecond?: number;
    longitudeDegree?: number;
    longitudeMinute?: number;
    longitudeSecond?: number;
    order?: number;
    entity?: Salvage;
    fkEntityId?: number;
}
