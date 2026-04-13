import { BeritaAcaraPerpanjanganPengembanganTuks } from './beritaAcaraPerpanjanganPengembanganTuks';
import { Employee } from './employee';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganPengembanganTuksAuditor extends BaseEntity<number> { 
    beritaAcara?: BeritaAcaraPerpanjanganPengembanganTuks;
    fkBeritaAcaraId?: number;
    employee?: Employee;
    fkEmployeeId?: string;
    isPortAuthority?: boolean;
}
