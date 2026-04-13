import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoWaterwayUsageServiceInfo extends BaseEntity<number> { 
    type?: string;
    description?: string;
    quantity?: number;
    unit?: string;
    entity?: Eblanko;
    fkEntityId?: number;
}
