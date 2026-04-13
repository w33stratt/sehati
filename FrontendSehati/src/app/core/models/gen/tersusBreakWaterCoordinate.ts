import { Tersus } from './tersus';
import { BaseEntity } from './baseEntity';

export interface TersusBreakWaterCoordinate extends BaseEntity<number> { 
    latitudeDegree?: number;
    latitudeMinute?: number;
    latitudeSecond?: number;
    longitudeDegree?: number;
    longitudeMinute?: number;
    longitudeSecond?: number;
    order?: number;
    tersus?: Tersus;
    fkTersusId?: number;
}
