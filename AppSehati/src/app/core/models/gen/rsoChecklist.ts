import { Rso } from './rso';
import { BaseEntity } from './baseEntity';

export interface RsoChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: Rso;
    fkEntityId?: number;
}
