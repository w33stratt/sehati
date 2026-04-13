import { BeritaAcaraPengembanganTersus } from './beritaAcaraPengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengembanganTersusChecklist extends BaseEntity<number> { 
    key?: string;
    isValid?: boolean | null;
    note?: string;
    entity?: BeritaAcaraPengembanganTersus;
    fkEntityId?: number;
}
