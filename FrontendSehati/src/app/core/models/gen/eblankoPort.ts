import { EblankoPortType } from './eblankoPortType';
import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoPort extends BaseEntity<number> { 
    name?: string;
    type?: EblankoPortType;
    entity?: Eblanko;
    fkEntityId?: number;
}
