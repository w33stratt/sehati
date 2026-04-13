import { BeritaAcaraPengoperasianTuks } from './beritaAcaraPengoperasianTuks';
import { Employee } from './employee';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengoperasianTuksAuditor extends BaseEntity<number> { 
    beritaAcara?: BeritaAcaraPengoperasianTuks;
    fkBeritaAcaraId?: number;
    employee?: Employee;
    fkEmployeeId?: string;
    isPortAuthority?: boolean;
}
