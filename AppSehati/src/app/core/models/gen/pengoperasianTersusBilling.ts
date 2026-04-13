import { PengoperasianTersus } from './pengoperasianTersus';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PengoperasianTersusBilling extends BaseEntity<number> { 
    entity?: PengoperasianTersus;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
