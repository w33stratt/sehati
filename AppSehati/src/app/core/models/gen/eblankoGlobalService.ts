import { Eblanko } from './eblanko';
import { BaseEntity } from './baseEntity';

export interface EblankoGlobalService extends BaseEntity<number> { 
    payerName?: string;
    payerNpwp?: string;
    payerPhoneNumber?: string;
    payerAddress?: string;
    entity?: Eblanko;
    fkEntityId?: number;
}
