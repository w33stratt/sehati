import { KerjaReklamasiArea } from './kerjaReklamasiArea';
import { BaseEntity } from './baseEntity';

export interface KerjaReklamasiAreaCoordinate extends BaseEntity<number> { 
    latitudeDegree?: number;
    latitudeMinute?: number;
    latitudeSecond?: number;
    longitudeDegree?: number;
    longitudeMinute?: number;
    longitudeSecond?: number;
    order?: number;
    entity?: KerjaReklamasiArea;
    fkEntityId?: number;
}
