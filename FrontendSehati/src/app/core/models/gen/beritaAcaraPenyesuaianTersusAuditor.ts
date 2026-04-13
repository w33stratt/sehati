import { BeritaAcaraPenyesuaianTersus } from './beritaAcaraPenyesuaianTersus';
import { Employee } from './employee';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPenyesuaianTersusAuditor extends BaseEntity<number> { 
    beritaAcara?: BeritaAcaraPenyesuaianTersus;
    fkBeritaAcaraId?: number;
    employee?: Employee;
    fkEmployeeId?: string;
    isPortAuthority?: boolean;
}
