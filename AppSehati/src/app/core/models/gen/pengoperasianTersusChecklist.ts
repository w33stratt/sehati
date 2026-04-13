import { PengoperasianTersus } from './pengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface PengoperasianTersusChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PengoperasianTersus;
    fkEntityId?: number;
}
