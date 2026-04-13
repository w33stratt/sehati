import { Tersus } from './tersus';
import { Geometry } from './geometry';
import { BaseEntity } from './baseEntity';

export interface TersusGeometry extends BaseEntity<number> { 
    tersus?: Tersus;
    fkTersusId?: number;
    geometry?: Geometry;
    fkGeometryId?: number;
}
