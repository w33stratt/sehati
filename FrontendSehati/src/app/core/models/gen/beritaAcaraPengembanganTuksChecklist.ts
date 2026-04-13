import { BeritaAcaraPengembanganTuks } from './beritaAcaraPengembanganTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengembanganTuksChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: BeritaAcaraPengembanganTuks;
    fkEntityId?: number;
}
