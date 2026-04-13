import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoConcessionServiceInfo extends BaseEntity<number> { 
    type?: string;
    grossIncome?: number;
    unit?: string;
    entity?: Eblanko;
    fkEntityId?: number;
}
