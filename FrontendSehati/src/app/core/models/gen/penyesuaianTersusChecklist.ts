import { PenyesuaianTersus } from './penyesuaianTersus';
import { BaseEntity } from './baseEntity';

export interface PenyesuaianTersusChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: PenyesuaianTersus;
    fkEntityId?: number;
}
