import { PenyesuaianTuks } from './penyesuaianTuks';
import { BaseEntity } from './baseEntity';

export interface PenyesuaianTuksChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PenyesuaianTuks;
    fkEntityId?: number;
}
