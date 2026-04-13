import { Region } from './region';

export interface PassengerPort { 
    id?: string;
    code?: string;
    name?: string;
    isWilker?: boolean | null;
    isActive?: boolean;
    version?: string;
    timeZone?: number;
    deletedAt?: Date | null;
    region?: Region;
    fkRegionId?: string;
}
