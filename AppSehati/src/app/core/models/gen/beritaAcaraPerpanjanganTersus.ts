import { BeritaAcaraPerpanjanganTersusStatus } from './beritaAcaraPerpanjanganTersusStatus';
import { LayananType } from './layananType';
import { Company } from './company';
import { Tersus } from './tersus';
import { BeritaAcaraPerpanjanganTersusDocument } from './beritaAcaraPerpanjanganTersusDocument';
import { BeritaAcaraPerpanjanganTersusAuditor } from './beritaAcaraPerpanjanganTersusAuditor';
import { BeritaAcaraPerpanjanganTersusNote } from './beritaAcaraPerpanjanganTersusNote';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPerpanjanganTersus extends BaseEntity<number> { 
    key?: string;
    number?: string;
    permitNumber?: string;
    revision?: number;
    submissionDate?: Date | null;
    auditPlanDate?: Date;
    auditDate?: Date | null;
    lastStatus?: BeritaAcaraPerpanjanganTersusStatus;
    layananType?: LayananType;
    companyRepresentatives?: string[];
    processInstanceKey?: number | null;
    processInstanceVersion?: number | null;
    taskId?: string;
    portAuthorityConclusions?: string[];
    company?: Company;
    fkCompanyId?: string;
    owner?: Company;
    fkOwnerId?: string;
    tersus?: Tersus;
    fkTersusId?: number | null;
    sourceTersus?: Tersus;
    fkSourceTersusId?: number | null;
    documents?: BeritaAcaraPerpanjanganTersusDocument[];
    auditors?: BeritaAcaraPerpanjanganTersusAuditor[];
    notes?: BeritaAcaraPerpanjanganTersusNote[];
}
