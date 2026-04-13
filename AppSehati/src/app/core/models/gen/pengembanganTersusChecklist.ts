import { PengembanganTersus } from './pengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface PengembanganTersusChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PengembanganTersus;
    fkEntityId?: number;
}
