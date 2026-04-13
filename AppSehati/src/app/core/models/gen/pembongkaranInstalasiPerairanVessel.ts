import { PembongkaranInstalasiPerairan } from './pembongkaranInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PembongkaranInstalasiPerairanVessel extends BaseEntity<number> { 
    name?: string;
    djplVesselId?: string;
    registrationNumber?: string;
    ownerName?: string;
    entity?: PembongkaranInstalasiPerairan;
    fkEntityId?: number;
}
