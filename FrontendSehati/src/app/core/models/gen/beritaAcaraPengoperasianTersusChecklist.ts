import { BeritaAcaraPengoperasianTersus } from './beritaAcaraPengoperasianTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengoperasianTersusChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: BeritaAcaraPengoperasianTersus;
    fkEntityId?: number;
}
