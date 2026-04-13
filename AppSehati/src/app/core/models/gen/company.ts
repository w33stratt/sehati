import { NibStatus } from './nibStatus';
import { BusinessType } from './businessType';
import { Region } from './region';

export interface Company { 
    id?: string;
    nib?: string;
    name?: string;
    npwp?: string;
    nibStatus?: NibStatus;
    nibDate?: Date;
    phoneNumber?: string;
    email?: string;
    address?: string;
    businessType?: BusinessType;
    region?: Region;
    fkRegionId?: string;
}
