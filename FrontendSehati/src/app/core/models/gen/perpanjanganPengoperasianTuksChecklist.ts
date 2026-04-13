import { PerpanjanganPengoperasianTuks } from './perpanjanganPengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengoperasianTuksChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PerpanjanganPengoperasianTuks;
    fkEntityId?: number;
}
