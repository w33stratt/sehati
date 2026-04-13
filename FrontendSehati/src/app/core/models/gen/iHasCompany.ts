import { Company } from './company';

export interface IHasCompany { 
    company?: Company;
    fkCompanyId?: string;
    owner?: Company;
    fkOwnerId?: string;
}
