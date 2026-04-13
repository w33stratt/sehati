import { BeritaAcaraPengembanganTuksStatus } from './beritaAcaraPengembanganTuksStatus';
import { BeritaAcaraPengembanganTuks } from './beritaAcaraPengembanganTuks';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengembanganTuksTransaction extends BaseEntity<number> { 
    status?: BeritaAcaraPengembanganTuksStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: BeritaAcaraPengembanganTuks;
    fkEntityId?: number;
}
