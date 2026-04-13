import { PerpanjanganPengoperasianTersus } from './perpanjanganPengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPengoperasianTersusChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PerpanjanganPengoperasianTersus;
    fkEntityId?: number;
}
