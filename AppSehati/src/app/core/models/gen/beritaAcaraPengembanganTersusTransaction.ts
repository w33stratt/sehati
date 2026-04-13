import { BeritaAcaraPengembanganTersusStatus } from './beritaAcaraPengembanganTersusStatus';
import { BeritaAcaraPengembanganTersus } from './beritaAcaraPengembanganTersus';
import { BaseEntity } from './baseEntity';

export interface BeritaAcaraPengembanganTersusTransaction extends BaseEntity<number> { 
    status?: BeritaAcaraPengembanganTersusStatus;
    processInstanceKey?: number;
    processInstanceVersion?: number;
    entity?: BeritaAcaraPengembanganTersus;
    fkEntityId?: number;
}
