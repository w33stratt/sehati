import { SehatiUser } from './sehatiUser';
import { BaseEntity } from './baseEntity';

export interface UnavailableUser extends BaseEntity<number> { 
    sehatiUser?: SehatiUser;
    fkUserId?: string;
}
