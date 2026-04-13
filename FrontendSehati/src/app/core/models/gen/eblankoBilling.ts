import { Eblanko } from './eblanko';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface EblankoBilling extends BaseEntity<number> { 
    entity?: Eblanko;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
