import { BeritaAcaraPembangunanTersus } from './beritaAcaraPembangunanTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPembangunanTersusChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: BeritaAcaraPembangunanTersus;
    fkEntityId?: number;
}
