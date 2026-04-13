import { PembangunanTuks } from './pembangunanTuks';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PembangunanTuksBilling extends BaseEntity<number> { 
    entity?: PembangunanTuks;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
