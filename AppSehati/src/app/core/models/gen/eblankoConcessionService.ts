import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoConcessionService extends BaseEntity<number> { 
    legalEntityName?: string;
    legalEntityNpwp?: string;
    legalEntityAddress?: string;
    entity?: Eblanko;
    fkEntityId?: number;
}
