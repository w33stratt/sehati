import { PerpanjanganPengoperasianTuks } from './perpanjanganPengoperasianTuks';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengoperasianTuksBilling extends BaseEntity<number> { 
    entity?: PerpanjanganPengoperasianTuks;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
