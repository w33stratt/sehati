import { Sutt } from './sutt';
import { BaseEntity } from './baseEntity';

export interface SuttChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: Sutt;
    fkEntityId?: number;
}
