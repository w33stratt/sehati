import { BeritaAcaraPengembanganTuksStatus } from './beritaAcaraPengembanganTuksStatus';
import { BeritaAcaraPengembanganTuks } from './beritaAcaraPengembanganTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengembanganTuksNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: BeritaAcaraPengembanganTuksStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: BeritaAcaraPengembanganTuks;
    fkEntityId?: number;
}
