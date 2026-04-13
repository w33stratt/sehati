import { PembangunanTuks } from './pembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface PembangunanTuksChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PembangunanTuks;
    fkEntityId?: number;
}
