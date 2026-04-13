import { KerjaKerukReklamasiArea } from './kerjaKerukReklamasiArea';
import { BaseEntity } from './baseEntity';

export interface KerjaKerukReklamasiAreaCoordinate extends BaseEntity<number> { 
    latitudeDegree?: number;
    latitudeMinute?: number;
    latitudeSecond?: number;
    longitudeDegree?: number;
    longitudeMinute?: number;
    longitudeSecond?: number;
    order?: number;
    entity?: KerjaKerukReklamasiArea;
    fkEntityId?: number;
}
