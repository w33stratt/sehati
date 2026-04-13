import { BeritaAcaraPengembanganTersus } from './beritaAcaraPengembanganTersus';
import { Employee } from './employee';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengembanganTersusAuditor extends BaseEntity<number> { 
    beritaAcara?: BeritaAcaraPengembanganTersus;
    fkBeritaAcaraId?: number;
    employee?: Employee;
    fkEmployeeId?: string;
    isPortAuthority?: boolean;
}
