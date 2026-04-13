import { PerpanjanganTersus } from './perpanjanganTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganTersusChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PerpanjanganTersus;
    fkEntityId?: number;
}
