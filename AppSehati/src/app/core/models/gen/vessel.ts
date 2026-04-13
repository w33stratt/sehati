import { Company } from './company';
import { BaseEntity } from './baseEntity';

export interface Vessel extends BaseEntity<string> { 
    name?: string;
    grossTonnage?: number;
    length?: number;
    flag?: string;
    callSign?: string;
    constructionYear?: number;
    company?: Company;
    fkCompanyId?: string;
}
