import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoPupServiceInfo extends BaseEntity<number> { 
    type?: string;
    quantity?: number;
    unit?: string;
    entity?: Eblanko;
    fkEntityId?: number;
}
