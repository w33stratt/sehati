import { PemanfaatanInstalasiPerairan } from './pemanfaatanInstalasiPerairan';
import { BaseEntity } from './baseEntity';

export interface PemanfaatanInstalasiPerairanVessel extends BaseEntity<number> { 
    name?: string;
    djplVesselId?: string;
    registrationNumber?: string;
    ownerName?: string;
    entity?: PemanfaatanInstalasiPerairan;
    fkEntityId?: number;
}
