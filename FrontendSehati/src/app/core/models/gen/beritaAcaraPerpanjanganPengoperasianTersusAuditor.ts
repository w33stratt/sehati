import { BeritaAcaraPerpanjanganPengoperasianTersus } from './beritaAcaraPerpanjanganPengoperasianTersus';
import { Employee } from './employee';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengoperasianTersusAuditor extends BaseEntity<number> { 
    beritaAcara?: BeritaAcaraPerpanjanganPengoperasianTersus;
    fkBeritaAcaraId?: number;
    employee?: Employee;
    fkEmployeeId?: string;
    isPortAuthority?: boolean;
}
