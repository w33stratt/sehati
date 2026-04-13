import { BeritaAcaraPengembanganTuks } from './beritaAcaraPengembanganTuks';
import { Employee } from './employee';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengembanganTuksAuditor extends BaseEntity<number> { 
    beritaAcara?: BeritaAcaraPengembanganTuks;
    fkBeritaAcaraId?: number;
    employee?: Employee;
    fkEmployeeId?: string;
    isPortAuthority?: boolean;
}
