import { BeritaAcaraPenyesuaianTuks } from './beritaAcaraPenyesuaianTuks';
import { Employee } from './employee';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPenyesuaianTuksAuditor extends BaseEntity<number> { 
    beritaAcara?: BeritaAcaraPenyesuaianTuks;
    fkBeritaAcaraId?: number;
    employee?: Employee;
    fkEmployeeId?: string;
    isPortAuthority?: boolean;
}
