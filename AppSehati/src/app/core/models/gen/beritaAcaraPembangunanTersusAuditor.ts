import { BeritaAcaraPembangunanTersus } from './beritaAcaraPembangunanTersus';
import { Employee } from './employee';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPembangunanTersusAuditor extends BaseEntity<number> { 
    beritaAcara?: BeritaAcaraPembangunanTersus;
    fkBeritaAcaraId?: number;
    employee?: Employee;
    fkEmployeeId?: string;
    isPortAuthority?: boolean;
}
