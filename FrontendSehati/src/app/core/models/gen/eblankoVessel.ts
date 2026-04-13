import { EblankoVesselVoyageType } from './eblankoVesselVoyageType';
import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoVessel extends BaseEntity<number> { 
    name?: string;
    owner?: string;
    grossTonnage?: number | null;
    lengthOverall?: number | null;
    flag?: string;
    callSign?: string;
    portOfOrigin?: string;
    portOfDestination?: string;
    arrivalDate?: Date | null;
    departureDate?: Date | null;
    voyageType?: EblankoVesselVoyageType;
    pkkNumber?: string;
    entity?: Eblanko;
    fkEntityId?: number;
}
