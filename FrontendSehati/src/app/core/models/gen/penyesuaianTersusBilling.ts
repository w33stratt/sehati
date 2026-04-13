import { PenyesuaianTersus } from './penyesuaianTersus';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PenyesuaianTersusBilling extends BaseEntity<number> { 
    entity?: PenyesuaianTersus;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
