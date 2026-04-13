import { BeritaAcaraPengoperasianTersus } from './beritaAcaraPengoperasianTersus';
import { Employee } from './employee';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengoperasianTersusAuditor extends BaseEntity<number> { 
    beritaAcara?: BeritaAcaraPengoperasianTersus;
    fkBeritaAcaraId?: number;
    employee?: Employee;
    fkEmployeeId?: string;
    isPortAuthority?: boolean;
}
