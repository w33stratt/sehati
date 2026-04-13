import { PengembanganTuks } from './pengembanganTuks';
import { SimponiBilling } from './simponiBilling';
import { BaseEntity } from './baseEntity';

export interface PengembanganTuksBilling extends BaseEntity<number> { 
    entity?: PengembanganTuks;
    fkEntityId?: number;
    billing?: SimponiBilling;
    fkBillingId?: number;
}
