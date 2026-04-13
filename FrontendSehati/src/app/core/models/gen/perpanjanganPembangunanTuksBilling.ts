import { PerpanjanganPembangunanTuks } from './perpanjanganPembangunanTuks';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPembangunanTuksBilling extends BaseEntity<number> { 
    entity?: PerpanjanganPembangunanTuks;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
