import { PerpanjanganPembangunanTuks } from './perpanjanganPembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface PerpanjanganPembangunanTuksChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PerpanjanganPembangunanTuks;
    fkEntityId?: number;
}
