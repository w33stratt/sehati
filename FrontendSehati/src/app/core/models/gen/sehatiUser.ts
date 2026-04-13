import { Company } from './company';
import { Employee } from './employee';

export interface SehatiUser { 
    id?: string;
    userName?: string;
    email?: string;
    phoneNumber?: string;
    fullName?: string;
    djplUserId?: string;
    isActive?: boolean;
    company?: Company;
    fkCompanyId?: string;
    employee?: Employee;
    fkEmployeeId?: string;
}
