import { Salvage } from './salvage';
import { BaseEntity } from './baseEntity';

export interface SalvageVessel extends BaseEntity<number> { 
    name?: string;
    djplVesselId?: string;
    registrationNumber?: string;
    ownerName?: string;
    entity?: Salvage;
    fkEntityId?: number;
}
