import { BeritaAcaraPenyesuaianTuks } from './beritaAcaraPenyesuaianTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPenyesuaianTuksChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: BeritaAcaraPenyesuaianTuks;
    fkEntityId?: number;
}
