import { BeritaAcaraPengembanganTersusStatus } from './beritaAcaraPengembanganTersusStatus';
import { BeritaAcaraPengembanganTersus } from './beritaAcaraPengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengembanganTersusNote extends BaseEntity<number> { 
    note?: string;
    author?: string;
    status?: BeritaAcaraPengembanganTersusStatus;
    isPublic?: boolean;
    isAction?: boolean;
    entity?: BeritaAcaraPengembanganTersus;
    fkEntityId?: number;
}
