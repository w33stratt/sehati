import { BaseEntity } from './baseEntity';

export interface LayananTask extends BaseEntity<number> { 
    number?: string;
    status?: string;
    layananType?: string;
    applicantId?: string;
    applicantType?: string;
    satuanKerjaCodes?: string[];
}
