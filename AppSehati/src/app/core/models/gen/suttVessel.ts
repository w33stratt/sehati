import { Sutt } from './sutt';
import { BaseEntity } from './baseEntity';

export interface SuttVessel extends BaseEntity<number> { 
    name?: string;
    djplVesselId?: string;
    registrationNumber?: string;
    ownerName?: string;
    entity?: Sutt;
    fkEntityId?: number;
}
