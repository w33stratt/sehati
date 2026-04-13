import { PerpanjanganPembangunanTersus } from './perpanjanganPembangunanTersus';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPembangunanTersusChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PerpanjanganPembangunanTersus;
    fkEntityId?: number;
}
