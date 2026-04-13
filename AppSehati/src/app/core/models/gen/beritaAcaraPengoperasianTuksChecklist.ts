import { BeritaAcaraPengoperasianTuks } from './beritaAcaraPengoperasianTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengoperasianTuksChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: BeritaAcaraPengoperasianTuks;
    fkEntityId?: number;
}
