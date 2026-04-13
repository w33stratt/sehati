import { Company } from './company';
import { Tersus } from './tersus';
import { BaseEntity } from './baseEntity';

export interface PemindahanTersus extends BaseEntity<number> { 
    token?: string;
    expiredAt?: Date;
    company?: Company;
    fkCompanyId?: string;
    owner?: Company;
    fkOwnerId?: string;
    tersus?: Tersus;
    fkTersusId?: number;
}
