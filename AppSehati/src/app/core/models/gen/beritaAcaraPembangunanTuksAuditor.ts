import { BeritaAcaraPembangunanTuks } from './beritaAcaraPembangunanTuks';
import { Employee } from './employee';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPembangunanTuksAuditor extends BaseEntity<number> { 
    beritaAcara?: BeritaAcaraPembangunanTuks;
    fkBeritaAcaraId?: number;
    employee?: Employee;
    fkEmployeeId?: string;
    isPortAuthority?: boolean;
}
