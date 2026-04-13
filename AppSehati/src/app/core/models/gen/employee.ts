import { SatuanKerja } from './satuanKerja';
import { SehatiUser } from './sehatiUser';

export interface Employee { 
    id?: string;
    nip?: string;
    nik?: string;
    name?: string;
    email?: string;
    phoneNumber?: string;
    structuralPosition?: string;
    functionalPosition?: string;
    isActive?: boolean;
    isPositionUpdated?: boolean;
    deletedAt?: Date | null;
    satuanKerja?: SatuanKerja;
    fkSatuanKerjaId?: string;
    sehatiUser?: SehatiUser;
}
