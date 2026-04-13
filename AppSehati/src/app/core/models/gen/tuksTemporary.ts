import { LayananType } from './layananType';
import { Company } from './company';
import { Tuks } from './tuks';
import { BaseEntity } from './baseEntity';

export interface TuksTemporary extends BaseEntity<number> { 
    layananType?: LayananType;
    data?: string;
    note?: string;
    submissionDate?: Date | null;
    approvedBy?: string;
    approvedDate?: Date | null;
    company?: Company;
    fkCompanyId?: string;
    tuks?: Tuks;
    fkTuksId?: number | null;
}
