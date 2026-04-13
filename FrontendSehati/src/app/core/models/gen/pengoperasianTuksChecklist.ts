import { PengoperasianTuks } from './pengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface PengoperasianTuksChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PengoperasianTuks;
    fkEntityId?: number;
}
