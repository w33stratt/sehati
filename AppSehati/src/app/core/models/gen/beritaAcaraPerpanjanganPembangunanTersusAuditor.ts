import { BeritaAcaraPerpanjanganPembangunanTersus } from './beritaAcaraPerpanjanganPembangunanTersus';
import { Employee } from './employee';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPembangunanTersusAuditor extends BaseEntity<number> { 
    beritaAcara?: BeritaAcaraPerpanjanganPembangunanTersus;
    fkBeritaAcaraId?: number;
    employee?: Employee;
    fkEmployeeId?: string;
    isPortAuthority?: boolean;
}
