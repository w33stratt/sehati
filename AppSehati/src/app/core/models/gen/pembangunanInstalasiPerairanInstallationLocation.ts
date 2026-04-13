import { PembangunanInstalasiPerairanInstallationCoordinate } from './pembangunanInstalasiPerairanInstallationCoordinate';
import { PembangunanInstalasiPerairan } from './pembangunanInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanInstallationLocation extends BaseEntity<number> { 
    description?: string;
    coordinates?: PembangunanInstalasiPerairanInstallationCoordinate[];
    entity?: PembangunanInstalasiPerairan;
    fkEntityId?: number;
}
