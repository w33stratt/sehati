

export interface DjplVesselPortOfCall { 
    id?: string;
    simpaduNumber?: string;
    pkkNumber?: string;
    portName?: string;
    portId?: string;
    portUnlocode?: string;
    portOfOriginName?: string;
    portOfOriginId?: string;
    portOfOriginUnlocode?: string;
    vesselId?: string;
    vesselName?: string;
    vesselRegistrationNumber?: string;
    routeType?: string;
    arrivalDate?: Date | null;
    departureDate?: Date | null;
    cargoType?: string;
    stevedoringCompanyName?: string;
    isDomestic?: boolean | null;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
