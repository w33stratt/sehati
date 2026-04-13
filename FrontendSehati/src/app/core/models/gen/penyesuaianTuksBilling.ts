import { PenyesuaianTuks } from './penyesuaianTuks';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PenyesuaianTuksBilling extends BaseEntity<number> { 
    entity?: PenyesuaianTuks;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
