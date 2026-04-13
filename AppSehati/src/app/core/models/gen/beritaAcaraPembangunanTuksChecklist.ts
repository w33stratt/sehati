import { BeritaAcaraPembangunanTuks } from './beritaAcaraPembangunanTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPembangunanTuksChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: BeritaAcaraPembangunanTuks;
    fkEntityId?: number;
}
