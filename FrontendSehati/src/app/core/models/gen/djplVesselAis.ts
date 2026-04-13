

export interface DjplVesselAis { 
    id?: string;
    callSign?: string;
    timestamp?: Date | null;
    vesselName?: string;
    vesselCategory?: string;
    heading?: number | null;
    course?: number | null;
    longitude?: number | null;
    latitude?: number | null;
    subtypeName?: string;
    subtypeCode?: number | null;
    imo?: string;
    flag?: string;
    estimatedTimeOfArrival?: string;
    destination?: string;
    deadweightTonnage?: number | null;
    grossTonnage?: number | null;
    dataCollectionDate?: Date | null;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
}
