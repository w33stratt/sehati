import { GeometryCategory } from './geometryCategory';
import { BaseEntity } from './baseEntity';

export interface Geometry extends BaseEntity<number> { 
    category?: GeometryCategory;
    geojson?: string;
}
