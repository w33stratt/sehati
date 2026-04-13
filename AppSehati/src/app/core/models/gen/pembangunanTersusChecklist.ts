import { PembangunanTersus } from './pembangunanTersus';
import { BaseEntity } from './baseEntity';

export interface PembangunanTersusChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PembangunanTersus;
    fkEntityId?: number;
}
