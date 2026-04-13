import { Salvage } from './salvage';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface SalvageBilling extends BaseEntity<number> { 
    entity?: Salvage;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
