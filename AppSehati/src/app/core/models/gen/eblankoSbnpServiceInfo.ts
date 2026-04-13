import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoSbnpServiceInfo extends BaseEntity<number> { 
    type?: string;
    grossTonnage?: number;
    unit?: string;
    entity?: Eblanko;
    fkEntityId?: number;
}
