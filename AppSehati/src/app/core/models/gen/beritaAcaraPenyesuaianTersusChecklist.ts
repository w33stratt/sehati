import { BeritaAcaraPenyesuaianTersus } from './beritaAcaraPenyesuaianTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPenyesuaianTersusChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: BeritaAcaraPenyesuaianTersus;
    fkEntityId?: number;
}
