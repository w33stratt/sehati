import { EblankoPup } from './eblankoPup';
import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoPupService extends BaseEntity<number> { 
    pup?: EblankoPup;
    fkPupId?: number;
    entity?: Eblanko;
    fkEntityId?: number;
}
