import { Dock } from './dock';
import { BaseEntity } from './baseEntity';

export interface DockCoordinate extends BaseEntity<number> { 
    latitudeDegree?: number;
    latitudeMinute?: number;
    latitudeSecond?: number;
    longitudeDegree?: number;
    longitudeMinute?: number;
    longitudeSecond?: number;
    order?: number;
    dock?: Dock;
    fkDockId?: number;
}
