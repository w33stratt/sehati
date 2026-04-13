import { EblankoStatus } from './eblankoStatus';
import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoTransaction extends BaseEntity<number> { 
    status?: EblankoStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: Eblanko;
    fkEntityId?: number;
}
