import { Region } from './region';

export interface SatuanKerja { 
    id?: string;
    code?: string;
    name?: string;
    type?: string;
    classification?: string;
    category?: string;
    uptName?: string;
    isActive?: boolean;
    version?: string;
    deletedAt?: Date | null;
    region?: Region;
    fkRegionId?: string;
}
