import { PengembanganTuks } from './pengembanganTuks';
import { BaseEntity } from './baseEntity';

export interface PengembanganTuksChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PengembanganTuks;
    fkEntityId?: number;
}
