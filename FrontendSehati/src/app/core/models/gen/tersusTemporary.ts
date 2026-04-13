import { LayananType } from './layananType';
import { Company } from './company';
import { Tersus } from './tersus';
import { BaseEntity } from './baseEntity';

export interface TersusTemporary extends BaseEntity<number> { 
    layananType?: LayananType;
    data?: string;
    note?: string;
    submissionDate?: Date | null;
    approvedBy?: string;
    approvedDate?: Date | null;
    company?: Company;
    fkCompanyId?: string;
    tersus?: Tersus;
    fkTersusId?: number | null;
}
