import { BeritaAcaraPerpanjanganTersus } from './beritaAcaraPerpanjanganTersus';
import { Employee } from './employee';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganTersusAuditor extends BaseEntity<number> { 
    beritaAcara?: BeritaAcaraPerpanjanganTersus;
    fkBeritaAcaraId?: number;
    employee?: Employee;
    fkEmployeeId?: string;
    isPortAuthority?: boolean;
}
