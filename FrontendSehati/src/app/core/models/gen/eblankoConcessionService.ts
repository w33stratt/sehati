import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoConcessionService extends BaseEntity<number> { 
    startDate?: Date;
    endDate?: Date;
    legalEntityName?: string;
    legalEntityNpwp?: string;
    legalEntityAddress?: string;
    entity?: Eblanko;
    fkEntityId?: number;
}
