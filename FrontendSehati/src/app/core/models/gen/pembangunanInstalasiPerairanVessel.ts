import { PembangunanInstalasiPerairan } from './pembangunanInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PembangunanInstalasiPerairanVessel extends BaseEntity<number> { 
    name?: string;
    djplVesselId?: string;
    registrationNumber?: string;
    ownerName?: string;
    entity?: PembangunanInstalasiPerairan;
    fkEntityId?: number;
}
