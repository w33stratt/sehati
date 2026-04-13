import { DjplTerminal } from './djplTerminal';

export interface DjplPort { 
    id?: string;
    code?: string;
    name?: string;
    unlocode?: string;
    hierarchy?: string;
    uptOfficeName?: string;
    version?: string;
    legalEntityName?: string;
    satkerId?: string;
    regionId?: string;
    administrativeAreaLevel1Name?: string;
    administrativeAreaLevel2Name?: string;
    longitude?: number | null;
    latitude?: number | null;
    isWilker?: boolean | null;
    isActive?: boolean;
    createdAt?: Date | null;
    updatedAt?: Date | null;
    deletedAt?: Date | null;
    terminals?: DjplTerminal[];
}
