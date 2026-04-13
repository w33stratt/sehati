import { BaseEntity } from './baseEntity';

export interface EmployeeRoleMapping extends BaseEntity<number> { 
    position?: string;
    role?: string;
}
