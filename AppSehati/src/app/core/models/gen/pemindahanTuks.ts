import { Company } from './company';
import { Tuks } from './tuks';
import { BaseEntity } from './baseEntity';

export interface PemindahanTuks extends BaseEntity<number> { 
    token?: string;
    expiredAt?: Date;
    company?: Company;
    fkCompanyId?: string;
    owner?: Company;
    fkOwnerId?: string;
    tuks?: Tuks;
    fkTuksId?: number;
}
