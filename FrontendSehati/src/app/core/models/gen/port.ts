import { SatuanKerja } from './satuanKerja';
import { Region } from './region';

export interface Port { 
    id?: string;
    code?: string;
    name?: string;
    isWilker?: boolean | null;
    isActive?: boolean;
    version?: string;
    deletedAt?: Date | null;
    satuanKerja?: SatuanKerja;
    fkSatuanKerjaId?: string;
    region?: Region;
    fkRegionId?: string;
}
